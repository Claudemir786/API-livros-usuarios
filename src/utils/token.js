import jwt from "jsonwebtoken";

const TOKEN = "i!*9'8H1g1}Vc-TYQCoE0BvxdG(',sw]m[GD1BsSJZf;Fx@+lD-(v-kGP#ghKG{";

//função que cria o token
export function createToken(user){
    const token = jwt.sign({name: user.name , email: user.email}, TOKEN ,({expiresIn: "1h"}));
    console.log("token criado com sucesso");
    return token;
}

//verifica se o token está correto
export function verifyToken(token){
    return jwt.verify(token, TOKEN);

}