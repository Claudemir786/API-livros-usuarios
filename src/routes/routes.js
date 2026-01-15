import { Router } from "express";
import User from "../controller/userController.js";
import Book from "../controller/bookController.js";
import { Auth } from "../middlewares/auth.js";
const routes = Router();

//rota teste
routes.get("/", (req,res)=>{
    res.status(200).json({success: true, message:"conectado com sucesso"});
})

//criando objeto
const user = new User();
const book = new Book();

//rotas usuário
routes.post("/api/login",user.login);
routes.get("/api/users", Auth, user.getUsers);
routes.get("/api/user/id", Auth, user.getUserId);
routes.put("/api/update/email", Auth, user.updateEmail);
routes.delete("/api/del",Auth, user.deleteUser);
routes.post("/api/create/user",Auth, user.create);

//rotas livros
routes.get("/api/books",Auth, book.getBooks);
routes.get("/api/book/id",Auth, book.getBookId);
routes.get("/api/book/name",Auth, book.getBookName);
routes.put("/api/update",Auth, book.updateBook);
routes.delete("/api/delete",Auth, book.deleteBook);
routes.post("/api/create/book",Auth, book.create);

export default routes;

