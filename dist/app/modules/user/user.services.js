"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signUpOtpServices = exports.createUserServices = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = require("../../config");
const otpGenarator_1 = require("../../helper/otpGenarator");
const user_model_1 = __importDefault(require("./user.model"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const emailTemplete_1 = require("../../helper/emailTemplete");
const tempSave_model_1 = __importDefault(require("../tempSave/tempSave.model"));
// export const createUserServices = async (payload: Tuser) => {
//     const otpCode = generateOtpCode()
//     const checkExistancy = await userModel.findOne({ email: payload.email });
//     if (checkExistancy ) {
//         throw new Error('user already exists')
//     }
//     const transporter = nodeMailer.createTransport({
//         service: 'gmail',
//         port: 587,
//         secure: false,
//         auth: {
//             user: envData.email,
//             pass: envData.emailPassword
//         }
//     })
//     const send = await transporter.sendMail({
//         from: {
//             name: 'Gravione',
//             address: envData.email as string
//         },
//         to: payload.email as string,
//         subject: 'Gravione email verification code--Sign Up',
//         text: '',
//         html: templeteString(payload.email, otpCode)
//     })
//     if (!send.response) {
//         throw new Error('faild to send email')
//     }
//     const credentials = {
//         ...payload,
//         otpCode: otpCode
//     }
//     const verificationToken = jwt.sign(credentials, envData.secretKey as string, { expiresIn: '20m' })
//     return verificationToken
// }
// export const signUpOtpServices = async (req: Request) => {
//     try {
//         const authHeader = req?.headers?.authorization;
//         if (!authHeader || !authHeader.startsWith("Bearer ")) {
//             throw new Error("Unauthorized: No token provided");
//         }
//         const token = req.headers.authorization?.split(' ')[1];
//         if (!token) {
//             throw new Error("Unauthorized: No token provided");
//         }
//         const decodeUser = jwt.verify(token, envData.secretKey as string) as JwtPayload;
//         if (!decodeUser) {
//             throw new Error('unauthorized user')
//         }
//         if (parseInt(decodeUser?.otpCode) !== parseInt(req.body?.otpCode)) {
//             throw new Error('invalid otp')
//         } 
//         const newUserPayload: Partial<Tuser> = {
//             userName: decodeUser?.userName,
//             email: decodeUser?.email,
//             password: decodeUser?.password,
//             isEmailVerified:true
//         }
//         const creatingMainUser = await userModel.create(newUserPayload)
//         if (!creatingMainUser) {
//             throw new Error('faild to create user')
//         }
//         const credentials:Partial<Tuser | { userId: Types.ObjectId }> = {
//             userName: creatingMainUser?.userName,
//             email: creatingMainUser?.email,
//            userId: creatingMainUser?._id  
//         }
//         const accessToken = jwt.sign(credentials, envData.secretKey as string, { expiresIn: '12d' })
//         return accessToken;
//     } catch (err: any) {
//         if (err.name === 'TokenExpiredError') {
//             throw new Error("otp code expierd");
//         }
//         throw new Error(err)
//     }
// }
const createUserServices = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const otpCode = (0, otpGenarator_1.generateOtpCode)();
    const checkExistancy = yield user_model_1.default.findOne({ email: payload.email });
    if (checkExistancy) {
        throw new Error('user already exists');
    }
    const creating = yield tempSave_model_1.default.create(payload);
    if (!creating) {
        throw new Error('faild to create user');
    }
    const transporter = nodemailer_1.default.createTransport({
        service: 'gmail',
        port: 587,
        secure: false,
        auth: {
            user: config_1.envData.email,
            pass: config_1.envData.emailPassword
        }
    });
    const send = yield transporter.sendMail({
        from: {
            name: 'Gravione',
            address: config_1.envData.email
        },
        to: payload.email,
        subject: 'Gravione email verification code--Sign Up',
        text: '',
        html: (0, emailTemplete_1.templeteString)(payload.email, otpCode)
    });
    if (!send.response) {
        throw new Error('faild to send email');
    }
    const credentials = {
        userId: creating._id,
        otpCode: otpCode
    };
    const verificationToken = jsonwebtoken_1.default.sign(credentials, config_1.envData.secretKey, { expiresIn: '10m' });
    return verificationToken;
});
exports.createUserServices = createUserServices;
const signUpOtpServices = (req) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    try {
        const authHeader = (_a = req === null || req === void 0 ? void 0 : req.headers) === null || _a === void 0 ? void 0 : _a.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new Error("Unauthorized: No token provided");
        }
        const token = (_b = req.headers.authorization) === null || _b === void 0 ? void 0 : _b.split(' ')[1];
        if (!token) {
            throw new Error("Unauthorized: No token provided");
        }
        const decodeUser = jsonwebtoken_1.default.verify(token, config_1.envData.secretKey);
        if (!decodeUser) {
            throw new Error('unauthorized user');
        }
        if (parseInt(decodeUser === null || decodeUser === void 0 ? void 0 : decodeUser.otpCode) !== parseInt((_c = req.body) === null || _c === void 0 ? void 0 : _c.otpCode)) {
            throw new Error('invalid otp');
        }
        const findTempUser = yield tempSave_model_1.default.findById(decodeUser === null || decodeUser === void 0 ? void 0 : decodeUser.userId);
        if (!findTempUser) {
            throw new Error('temp user not found');
        }
        const newUserPayload = {
            userName: findTempUser.userName,
            email: findTempUser.email,
            password: findTempUser.password,
            isEmailVerified: true
        };
        const creatingMainUser = yield user_model_1.default.create(newUserPayload);
        if (!creatingMainUser) {
            throw new Error('faild to create user');
        }
        const deleting = yield tempSave_model_1.default.findByIdAndDelete(decodeUser === null || decodeUser === void 0 ? void 0 : decodeUser.userId);
        if (!deleting) {
            throw new Error('faild to delete temp user');
        }
        const credentials = {
            userName: creatingMainUser.userName,
            email: creatingMainUser.email,
            userId: creatingMainUser === null || creatingMainUser === void 0 ? void 0 : creatingMainUser._id
        };
        const accessToken = jsonwebtoken_1.default.sign(credentials, config_1.envData.secretKey, { expiresIn: '12d' });
        return accessToken;
    }
    catch (err) {
        if (err.name === 'TokenExpiredError') {
            throw new Error("otp code expierd");
        }
        throw new Error(err);
    }
});
exports.signUpOtpServices = signUpOtpServices;
