import * as z from "zod";
import { toTypedSchema } from '@vee-validate/zod';

export const RegisterSchema = () => {
  return toTypedSchema(
    z.object({
      email: z.string().min(1, "Required").email("Invalid email"),
      name: z.string().min(1, "Required").trim(),
      password: z.string().min(4, "Password must be at least 4 characters long").trim(),
      confirmPassword: z.string().min(4).trim()
    }).refine((data) => data.password === data.confirmPassword,{
     message: "passwords don't match",
     path: ["confirmPassword"]
   })
  )
}


export const LoginSchema = () => {
  return toTypedSchema(
     z.object({
       email: z.string().min(1, "Required").email().trim(),
       password: z.string().min(4, "Password must be at least 4 characters long").trim()
     }) 
   )
}