import { USER } from "../Dao/database.js";
import { createToken } from "../utils/token.js";

export default class User{

    login(req,res){
        try{
            const {email, password} = req.body;
            if(!email || !password)res.status(401).json({success:false, message:"email ou senha não foram enviados corretamente"});            
            const userFind = USER.find(u => u.email === email && u.password === password);
            if(!userFind)res.status(401).json({success:false, message:"usuário não encontrado"});
            const token = createToken(userFind);
            return res.status(200).json({success:true, token: token});

        }catch(error){
            console.log("erro ao fazer login");
            return res.status(400).json({success:false, message:error});
        }
    }
    getUsers(req,res){
        try{
            const usersReturn = USER.map(u=>({
                name: u.name,
                email: u.email              
            }));
            return res.status(200).json({success:true, users:usersReturn})
            
        }catch(error){
            console.log("erro ao listar todos os usuários");
            return res.status(400).json({success:false, message:error});
        }       
    }
    getUserId(req,res){
        try{
            const {id} = req.body;
            if(!id) res.status(400).json({success:false, message:"ID enviado incorretamente"}); 

            const userFind = USER.find(u=> u.id == id);//encontra o usuário
            if(!userFind) res.status(400).json({success:false, message:"usuario não encontrado por id"});
            const userReturn = {name: userFind.name, email: userFind.email};//guarda apenas nome e email

            res.status(200).json({success:true, userReturn});

        }catch(error){
            console.log("erro ao  encontrar usuário por id");
            return res.status(400).json({success:false, message:"erro ao  encontrar usuário por id"});
        }
    }
    updateEmail(req,res){
        try{
            const {email,id} = req.body;
            if(!email || !id) res.status(400).json({succes:false, message:"Email ou id enviado incorretamente"});
            let find = false;
            USER.forEach(user=>{
                if(user.id == id){
                    user.email = email;
                    find = true;                                      
                }
            });
            if(!find) res.status(400).json({success: false, message:"usuário não foi encontrado"});

            const userEmail = USER.find(u=> u.email === email);
            console.log(`Nome: ${userEmail.name} e E-mail novo: ${userEmail.email}`);
            return res.status(200).json({success:true, message:"email alterado com sucesso"});

        }catch(error){

        }
    }
    deleteUser(req,res){
        try{
        const{id} = req.body;
        if(!id) res.status(400).json({success:false, message:"id não foi enviado corretamente"});

        const index = USER.findIndex(u=> u.id == id);//encontra a posição no array
        if(index === -1) res.status(400).json({success:false, message:"não foi encontrado usuário para remoção"});//se não encontrou           
        USER.splice(index,1);//remove o usuario com base na posição do array
       
        return res.status(200).json({success:true, message:"sucesso ao excluir usuário"});            

    }catch(error){
        console.log("erro ao deletar usuário");
        return res.status(400).json({succes:false, message:"erro ao deletar usuário"});
    }
}
    
    create(req,res){
        try{
            const{name,email,password} = req.body;
            if(!name || !email || !password)res.status(400).json({success:false, messsage:"não foram enviados dados corretamente"});
            
            const newUser = {id : USER.length + 1, name: name, email:email, password: password}//cria um novo usuário
            USER.push(newUser);
            console.log("usuários: ", USER);

            return res.status(201).json({success:true, message:"Usuário criado com sucesso"});
        }catch(error){
            console.log("erro ao criar novo usuário");
            return res.status(400).json({success:false, message:"erro ao criar novo usuário"});
        }
    }

}