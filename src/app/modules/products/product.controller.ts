import { RequestHandler } from "express";
import { catchAsync } from "../../helper/catchAsync";
import { productModel } from "./product.model";
import status from "http-status";


export const createProductController: RequestHandler = catchAsync(async (req, res, next) => {

    const creating = await productModel.create(req.body)
    if (!creating) {
        throw new Error('faild to create product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product created successfully",
        data: creating
    });

})


export const getAllProductController: RequestHandler = catchAsync(async (req, res, next) => {

    const queryObject: any = { ...req.query };
    const excludeFields = ['page', 'limit', 'sort', 'fields'];
    excludeFields.forEach(field => delete queryObject[field]);

    const pageNumber: number = parseInt(req.query.page as string) || 1;
    const limitValue: number = parseInt(req.query.limit as string) || 10;
    const skipValue = (pageNumber - 1) * limitValue;



    let totalDocument = await productModel.countDocuments(queryObject);
    const creating = await productModel.find({$and: [queryObject]}).skip(skipValue).limit(limitValue);
    if (!creating) {
        throw new Error('faild to retrived product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrivred successfully",
        data: creating,
        meta: {
            totalDocument,
            pageNumber,
            limitValue
        }
    });

})


export const getFeaturesProductController: RequestHandler = catchAsync(async (req, res, next) => {

     
    const data = await productModel.find({listing:'features'}).limit(3)
    if (!data) {
        throw new Error('faild to retrived product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrivred successfully",
        data,
    });

})


export const getSingleProductController: RequestHandler = catchAsync(async (req, res, next) => {

    const creating = await productModel.findById(req?.params?.id)

    if (!creating) {
        throw new Error('faild to retrived product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrivred successfully",
        data: creating
    });

})