import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { User } from "../types/user.type";

let userServices: UserService = new UserService();

export class UserController{

createUser(req:Request, res:Response):User{
  try{
    const user = userServices.createUser(req.body);
    return res.status(200).json(user);
  }catch(err){
    return res.status(500).json(message:err)
  }

}
}
