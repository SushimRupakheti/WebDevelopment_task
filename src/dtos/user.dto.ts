import {z} from "zod";
import { UserSchema } from "../types/user.type";

export const CreateUserDTO = UserSchema.pick({
    userName:true,
    id:true,
    email:true

})

export type CreateUserDTO = z.infer<typeof CreateUserDTO>