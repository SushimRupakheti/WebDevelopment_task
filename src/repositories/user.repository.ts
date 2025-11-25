import { User } from "../types/user.type";

export interface IUserRepository{
  createUser(user: User): User;
  getUsers(): User[];
  getUserById(id: String): User | undefined;
  updateUser(id: String): User;
  deleteUser(id: String): any;
}
export class UserRepository implements IUserRepository{
  createUser(user: User): User {
    throw new Error("Method not implemented.");
  }
  getUsers(): User[] {
    throw new Error("Method not implemented.");
  }
  getUserById(id: String): User | undefined {
    throw new Error("Method not implemented.");
  }
  updateUser(id: String): User {
    throw new Error("Method not implemented.");
  }
  deleteUser(id: String): any {
    throw new Error("Method not implemented.");
  }
  
}