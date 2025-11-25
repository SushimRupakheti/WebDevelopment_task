import { z } from "zod";

export const UserSchema = z.object({
  id: z.string().min(1, { message: "ID is required" }),
  userName: z.string().min(1, { message: "Username is required" }),
  email: z.string().min(1, { message: "Email is required" })
});
export type User = z.infer<typeof UserSchema>