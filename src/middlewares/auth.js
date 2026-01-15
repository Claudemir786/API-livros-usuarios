import { verifyToken } from "../utils/token.js";

export function Auth(req,res,next){
    try{
    const header = req.headers.authorization;   
    const [type,token] = header.split(" ");
     
    if(!type === 'Bearer' || !token)res.status(401).json({success: false, message:"token não foi enviado corretamente"});
    req.user = verifyToken(token);
    next();

    }catch(error){
        console.log("erro ao fazer autenticação: ", error);
        return res.status(401).json({success: false, message:"Erro ao fazer autenticação"});
    }
}
