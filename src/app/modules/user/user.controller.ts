import { NextFunction, Request, RequestHandler, Response } from "express";
import { createUserServices } from "./user.services";
import status from "http-status";
import { catchAsync } from "../../helper/catchAsync";
import userModel from "./user.model";
import { Tuser } from "./user.interface";
 



export const createUserController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const data: Tuser = {
        ...req?.body,
        // parentId: ''
    }

    const createUser = await createUserServices(data)
    if (!createUser) {
        throw new Error('faild to create user')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'user created successfully',
        token: createUser
    })

})

export const getSingleUserController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    if (req?.user?.role !== 'admin') {
        throw new Error('unauthorized access')
    }

    const findingUser = await userModel.findById(req?.params?.id)
    if (!findingUser) {
        throw new Error('user not found')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'user retrived successfully',
        data: findingUser
    })

})

export const getAllUserController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    if (req?.user?.role !== 'admin') {
        throw new Error('unauthorized access')
    }

    const pageNumber: number = parseInt(req?.query?.page as string) || 1
    const limitValue: number = parseInt(req.query?.limit as string) || 10
    const skipValue = (pageNumber - 1) * limitValue
    const queryData: any = {
        isDeleted: { $ne: true },
        _id: { $ne: req.user._id }
    }

    if (req.query.search) {
        const searchRegex = { $regex: req.query.search, $options: 'i' };
        queryData.$or = [
            { fullName: searchRegex },
            { email: searchRegex }
        ];
    }


    const findingUser = await userModel.find(queryData).sort({ createdAt: -1 }).skip(skipValue).limit(limitValue)
    const totalDocument = await userModel.find({}).countDocuments()
    if (!findingUser) {
        throw new Error('user not found')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'all user retrived successfully',
        data: findingUser,
        meta: {
            totalDocument,
            pageNumber: pageNumber,
            limitValue: limitValue
        }
    })

})

export const deleteUserController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    if (req?.user?.role !== 'admin') {
        throw new Error('unauthorized access')
    }

    const findingUser = await userModel.findByIdAndUpdate(req?.params?.id, { isDeleted: true }, { new: true, runValidators: true, context: 'query' })
    if (!findingUser) {
        throw new Error('faild to deleted user')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: 'user deleted successfully',
        data: findingUser
    })

})

// export const subscriptionController = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

//     const subscription = await subscriptionModel.findById(req.body?.id)
//     if (!subscription) {
//         throw new Error('subscription plan not found')
//     }

//     //  const durationObj = {
//     //     monthly: 30,
//     //     weekly: 7,
//     //     yearly: 365,
//     // } as const;

//     // type DurationType = keyof typeof durationObj;
//     // const durationType: DurationType = (req.body.durationType as DurationType) || 'monthly';


//     const value: Partial<Tuser> = {
//         expiredAt: new Date(Date.now() + (subscription?.duration as number) * 24 * 60 * 60 * 1000),
//         planType: subscription?.plan,
//         subscriptionStatus: 'active',
//         transectionId: req.body.transectionId || null
//     }

//     const findingUser = await userModel.findByIdAndUpdate(req?.user?._id, value, { new: true, runValidators: true, context: 'query' });

//     if (!findingUser) {
//         throw new Error('faild to updated user')
//     }

//     res.status(status.OK).json({
//         success: true,
//         status: status.OK,
//         message: 'user deleted successfully',
//         data: findingUser
//     })

// })
