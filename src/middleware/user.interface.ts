import { JwtPayload } from "jsonwebtoken";
export interface RegisterPayLoad{
    id?:string;
    name:string;
    email:string;
    password:string

}
export interface LoginPayLoad{
    email:string;
    password:string;
}

export interface Jwtload extends JwtPayload{
    userId:string;
    email:string;
    role:string;
}
