import { Types } from "mongoose"

 


export type Tuser = {
    userName : string,
    email : string,
    number : string,
    password : string,
    profileImage : string,
    role : 'user' | 'admin',
    savedProducts : Types.ObjectId[],
    isDeleted : boolean,
    isActive : boolean,
    isEmailVerified : boolean,
}