import { RequestHandler } from "express";
import { catchAsync } from "../../helper/catchAsync";
import { productModel } from "./product.model";
import status from "http-status";




export const createProductController: RequestHandler = catchAsync(async (req, res, next) => {


    if (req?.user?.role !== 'admin') {
        throw new Error('Unauthorized user to create product');
    }

    const creating = await productModel.create(req.body)
    if (!creating) {
        throw new Error('faild to create product')
    }

    res.status(status.CREATED).json({
        success: true,
        status: status.CREATED,
        message: "product created successfully",
        data: creating
    });

})

export const getAllProductController: RequestHandler = catchAsync(async (req, res, next) => {
    const queryObject: any = { ...req.query };


    const excludeFields = ['page', 'limit', 'sort', 'fields', 'filter'];
    excludeFields.forEach(field => delete queryObject[field]);

    const pageNumber: number = parseInt(req.query.page as string) || 1;
    const limitValue: number = parseInt(req.query.limit as string) || 10;
    const skipValue = (pageNumber - 1) * limitValue;



    let totalDocument = await productModel.countDocuments(queryObject);
    let data = await productModel.find({ $and: [queryObject] }).skip(skipValue).limit(limitValue);
    if (!data) {
        throw new Error('faild to retrived product')
    }

    if (req?.query?.filter === 'new-arrival') {
        totalDocument = await productModel.countDocuments({ listing: req?.query?.filter });
        data = await productModel.find({ listing: req?.query?.filter }).sort({ createdAt: -1 }).skip(skipValue).limit(limitValue);
    }


    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrivred successfully",
        data: data,
        meta: {
            totalDocument,
            pageNumber,
            limitValue
        }
    });

})


export const searchProductController: RequestHandler = catchAsync(async (req, res, next) => {

    const pageNumber: number = parseInt(req.query.page as string) || 1;
    const limitValue: number = parseInt(req.query.limit as string) || 10;
    const skipValue = (pageNumber - 1) * limitValue;

    const search = req.query.search as string;

    const data = await productModel.find({
        $or: [
            { title: { $regex: search, $options: 'i' } },
            { subCategory: { $regex: search, $options: 'i' } },
            { category: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { materials: { $in: [search] } },
        ]
    })
        .sort({ createdAt: -1 })
        .skip(skipValue)
        .limit(limitValue);

    if (!data) {
        throw new Error('faild to retrived product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product retrivred successfully",
        data: data,
        meta: {
            totalDocument: 50,
            pageNumber,
            limitValue
        }
    });

})

export const getFeaturesProductController: RequestHandler = catchAsync(async (req, res, next) => {


    const data = await productModel.find({ listing: 'features' }).limit(3)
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


export const updateProductController: RequestHandler = catchAsync(async (req, res, next) => {
    if (req?.user?.role !== 'admin') {
        throw new Error('Unauthorized user to update product');
    }

    const creating = await productModel.findByIdAndUpdate(req?.params?.id, req?.body, { runValidators: true, new: true, context: 'query' })

    if (!creating) {
        throw new Error('faild to update product')
    }

    res.status(status.OK).json({
        success: true,
        status: status.OK,
        message: "product update successfully",
        data: creating
    });

})