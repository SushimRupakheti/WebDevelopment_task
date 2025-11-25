import { UserRepository } from "../repositories/user.repository"
import { User } from "../types/user.type";

let userRepository: UserRepository = new UserRepository();

export class UserService{
  
  getUsers():User[]{
    return userRepository.getUsers();
  }
  deleteUser(id:String):any{
    return userRepository.deleteUser(id);
  }
  
  getUserById(id:String):User|undefined{
    return userRepository.getUserById(id);
  }
  
  createUser(newUser:User):User{
    return userRepository.createUser(newUser);
  }
  
  updateUser(id:String):User{
    return userRepository.updateUser(id);
  }
  
}