import mongoose, { Schema } from 'mongoose';
import { TsavedRecipe, Tuser } from './user.interface';
import validator from 'validator';

 

const userSchema = new Schema<Tuser>({
    fullName: {
        type: String,
         default: 'User',
        trim: true,
        minlength: [3, 'Full name must be at least 3 characters'],
        maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: [true, 'this user already exist'],
        validate: [validator.isEmail, 'Invalid email format'],
    },
    number: {
        type: String,
        default: '',
        trim: true,
        validate: {
            validator: function (number: string) {
                // Bangladeshi phone number validation
                // Supports formats: +8801XXXXXXXXX, 8801XXXXXXXXX, 01XXXXXXXXX, 1XXXXXXXXX
                const bangladeshiPhoneRegex = /^(?:\+88|88)?01[3-9]\d{8}$/;
                return bangladeshiPhoneRegex.test(number);
            },
            message: 'Please provide a valid Bangladeshi phone number (e.g., +8801XXXXXXXXX, 01XXXXXXXXX)',
        },
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters'],
        match: [
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/,
            'Password must include uppercase, lowercase, number, and special character'
        ],
    },
    profileImage: {
        type: String,
        default: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1757822614/qzvkz2mczodyvwasqtlk.jpg',
        validate: {
            validator: function (value: string) {
                return /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif))$/.test(value);
            },
            message: 'Invalid profile image URL',
        },
    },

    role: {
        type: String,
        enum: {
            values: ['user', 'admin'],
            message: '{VALUE} is not valid role',
        },
        default: 'user'
    },
    isActive: { type: Boolean, default: true, },
    isDeleted: { type: Boolean, default: false, }
}, { timestamps: true, strict: 'throw' })




const userModel = mongoose.model<Tuser>('users', userSchema);

export default userModel


