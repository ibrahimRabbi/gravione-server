import { Types } from "mongoose"

export type TsavedRecipe = {
     recipeId :  Types.ObjectId,
     collactionName :string
}


export type Tuser = {
    fullName : string,
    email : string,
    number : string,
    password : string,
    profileImage : string,
    role : 'user' | 'admin',
    isDeleted : boolean,
    isActive : boolean
}