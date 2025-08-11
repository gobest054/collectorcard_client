import {string, object, ref} from "yup"

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const mobileRegex = /^[0-9]{10,15}$/

export const loginSchema = object({
    email: string().test(
        "email check",
        "email must be a valid",
        (value)=>{
            return emailRegex.test(value)
        }),
    password:string().required(),
}).noUnknown()

export const registerSchema = object({
    username: string().required(),
    email: string().required(),
    password: string().min(4).required(),
    confirmPassword: string().oneOf([ref("password")], "confirmPassword must match password")
}).unknown()