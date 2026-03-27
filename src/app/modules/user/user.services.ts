import { Tuser } from "./user.interface";
import userModel from "./user.model";
import jwt from 'jsonwebtoken'
import { envData } from "../../config";



export const createUserServices = async (payload: Tuser) => {
    const data: Tuser = {
        ...payload,
        role: 'user',
    }

    const creating = await userModel.create(data)
    if (!creating) {
        throw new Error('faild to create user')
    }

    const credentials = {
        name: creating.fullName,
        email: creating.email,
        role: creating.role,
    }

    const accessToken = jwt.sign(credentials, envData.secretKey as string, { expiresIn: '12d' })
    return accessToken

}

