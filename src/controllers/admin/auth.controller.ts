import { Request, Response } from 'express';
import adminUser from '../../models/admin/admin.user.model.js';
import jwt from "jsonwebtoken";
export const login = async (req: Request, res: Response) => {
    try {
        const { email, password }: { email: string, password: string } = req.body;

        if (!email) {
            return res.status(400).json({ message: "email is empty" });
        }
        if (!password) {
            return res.status(400).json({ message: "password is empty" });
        }

        const admin = await adminUser.findOne({ email: email.toLowerCase() });
        if (!admin) return res.status(401).json({ message: "Invalid Credentials!" });

        const isMatch = await admin.comparePassword(password);
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials!" });

        //sign the jwt and send back data for login persistence
        const token = jwt.sign(
            //payload
            {
                id: admin.id,
                email: admin.email,
            },
            //secret key
            process.env.JWT_SECRET_KEY!,
            //expires in
            {
                expiresIn: '7d'
            }
        );
        res.status(200).json({ message: "Login successful", token: token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password, secretPassword } : {
            email:string, password:string, secretPassword: string | undefined
        } = req.body;

        if (!email) return res.status(400).json({ message: "Email is empty" });
        if (!password) return res.status(400).json({ message: "Password is empty" });
        if (!secretPassword) return res.status(400).json({ message: "Secret password is required" });

        if (!process.env.JWT_SECRET_KEY) throw new Error("JWT secret not set in env");

        if (secretPassword !== process.env.ADMIN_SECRET_PASSWORD) {
            return res.status(403).json({ message: "Invalid secret password" });
        }

        const existingAdmin = await adminUser.findOne({ email:email.toLowerCase() });
        if (existingAdmin) return res.status(409).json({ message: "Admin already exists" });

        const newAdmin = new adminUser({ email: email.toLowerCase(), password });
        await newAdmin.save();

        res.status(201).json({ message: "Admin registered successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};