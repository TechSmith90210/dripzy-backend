import mongoose, { model, Document } from "mongoose";
import bcrypt from "bcrypt";
import { CONSTANTS } from "../../utils/constants.js";
export interface IUser extends Document {
    username?: string;
    address?: string;
    email?: string;
    profilePic?: string;
    password?: string;
    authType: 'email' | 'google';
    comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new mongoose.Schema<IUser>({
    username: { type: String, required: false, unique: true },
    address: { type: String, default: '' },
    email: { type: String, required: false, unique: true },
    profilePic: { type: String, default: CONSTANTS.DEFAULT_AVATAR_URL },
    password: { type: String, required: false },
    authType: { type: String, enum: ['email', 'google'], default: 'email' }
},
    { timestamps: true });

userSchema.pre("save", async function (next) {
    if (!this.isModified("password") || !this.password) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err: any) {
        next(err);
    }
});

userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
    if (!this.password) return false;
    return bcrypt.compare(candidatePassword, this.password);
};

export default model<IUser>('User', userSchema);