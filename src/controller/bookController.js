import { BOOK } from "../Dao/database.js";

export default class Book{
    getBooks(req,res){
        try{
            res.status(200).json({success: true, BOOK});            

        }catch(error){
            console.log("erro ao listar todos os livros");
            res.status(400).json({success:false, message:"erro ao listar todos os livros"});
        }
    }
    getBookId(req,res){
        try{
            const {id} = req.body;
            if(!id)res.status(400).json({success:false, message:"id enviado oncorretamente"});

            const findBook = BOOK.find(b=> b.id == id);//encontra o livro
            if(!findBook)res.status(401).json({success:false, message:"livro não foi encontrado por id"});
            
            return res.status(200).json({success:true, book:findBook});

        }catch(error){
            console.log("erro ao buscar livro por id: ", error);
            return res.status(400).json({success:false, message:"erro ao buscar livro por id"})           
        }
    }
    getBookName(req,res){
        try{
            const {name} = req.body;
            if(!name)res.status(400).json({success:false, message:"o nome do livro foi enviado incorretamente"});

            const bookName = BOOK.find(b=> b.title === name);//procura o livro por nome
            if(!bookName)res.status(401).json({success:false, message:"o livro não foi encontrado"});

            res.status(200).json({success:true, book:bookName});

        }catch(error){
            console.log("erro na requisição ao buscar o livro: ",error);
            return res.status(400).json({success:false, message:"erro na requisição ao buscar o livro"});
        }
    }
    updateBook(req,res){
        try{
            const{id,title,author} = req.body;
            if(!id || !title || !author)res.status(400).json({success:false, message:"os dados foram enviados incorretamente"});
            //procura o livro pelo id e atualiza os valores
            BOOK.forEach(book=>{
                if(book.id == id){
                    book.author = author;
                    book.title = title;
                    console.log("dados alterados com sucesso");
                }
                    
            });

            //verifica se foi realmente alterado
            const verifBook = BOOK.find(b=>b.author === author);
            if(!verifBook)res.status(400).json({success:false, message:"o livro não foi alteardo corretamente"});
            //console.log("livros: ", BOOK);
            res.status(200).json({success:true, book: verifBook});

        }catch(error){
            console.log("erro ao fazer update: ", error);
            res.status(400).json({success:false, message:"erro ao fazer update na requisição"});            
        }

    }
    deleteBook(req,res){
        try{
            const{id}=req.body;
            if(!id)res.status(400).json({success:false, message:"Id foi enviado incorretamente"});
            //encontra o index
            const index = BOOK.findIndex(b=>b.id == id);
            if(index === -1)res.status(400).json({success:false, message:"livro não foi encontrado corretamente"});
            //delete o livro
            const deleteBook = BOOK.splice(index, 1);
            //console.log("livros: ", BOOK);
            return res.status(200).json({success:true, message:"livro excluido com sucesso"});

        }catch(error){
            console.log("erro ao fazer delete na requisição: ", error);
            return res.status(400).json({success:false, message:"erro ao fazer delete na requisição"});
        }
    }
    create(req,res){
        try{
            const{title,author,isbn} = req.body;
            if(!title || !author || !isbn)res.status(400).json({success:false, message:"dados enviados incorretamente"});
            const newBook = {id: BOOK.length +1, title: title, author: author, isbn: isbn}
            BOOK.push(newBook);
            //console.log("livros: ", BOOK);
            return res.status(201).json({success:true, message:"livro criado com sucesso"});

        }catch(error){
            console.log("erro ao fazer requisição put: ", error);
            return res.status(400).json({success:false, message:"erro ao fazer requisição put"});
        }
    }
}