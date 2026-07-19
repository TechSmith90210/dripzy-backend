import { Request, Response } from 'express';
import User from '../../models/app/user.model.js';
import jwt from "jsonwebtoken";
import admin from 'firebase-admin';

if (admin.apps.length === 0) {
  admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID || 'dripzy-42b70'
  });
}


export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!password || password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    if (!email) {
      return res.status(400).json({ message: 'Email and Password are required' });
    }

    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    const existingUser = await User.findOne({
      email: email
    });
    if (existingUser) {
      return res.status(400).json({ message: 'Account Already Exists With This Email, Please Login' });
    }

    const newUser = new User({ username: name, email: email, password: password });
    await newUser.save();

    const { password: _, ...userData } = newUser.toObject();

    //sign the jwt and send back data for login persistence
    const token = jwt.sign(
      //payload
      {
        id: newUser.id,
        email: newUser.email,
      },
      //secret key
      process.env.JWT_SECRET_KEY!,
      //expires in
      {
        expiresIn: '7d'
      }
    );

    if (token == null) {
      return res.status(400).json({ message: 'token is empty, try again.' });
    }

    res.status(201).json({ message: 'User registered successfully', user: userData, token: token });

  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Error saving user', error: err });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and Password are required' });
    }
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(400).json({ message: 'No user found with this email, please register' });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect password' });
    }

    //sign the jwt and send back data for login persistence
    const token = jwt.sign(
      //payload
      {
        id: user.id,
        email: user.email,
      },
      //secret key
      process.env.JWT_SECRET_KEY!,
      //expires in
      {
        expiresIn: '7d'
      }
    );

    const { password: _, ...userData } = user.toObject();
    res.status(200).json({ message: 'Login successful', user: userData, token: token });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Error logging in', error: err });
  }
}

export const getUserData = async (req: Request, res: Response) => {
  try {
    const authToken = req.headers['access-token'];
    if (!authToken) {
      return res.status(401).json({ message: 'No token provided' });
    }

    let decoded: any;
    try {
      decoded = jwt.verify(authToken as string, process.env.JWT_SECRET_KEY!);
    } catch (error) {
      return res.status(401).json({ message: 'Invalid or expired token', error: error });
    }

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ user: user });

  } catch (error) {
    console.error('Error getting user data:', error);
    res.status(500).json({ message: 'Error getting user data', error: error });
  }
}

export const googleLogin = async (req: Request, res: Response) => {
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ message: 'Firebase ID Token is required' });
    }

    // Verify the ID token using Firebase Admin SDK
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const { email, name } = decodedToken;

    if (!email) {
      return res.status(400).json({ message: 'Email not provided by Google' });
    }

    // Find or create the user in MongoDB
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({
        username: name || email.split('@')[0],
        email: email,
        authType: 'google',
      });
      await user.save();
    }

    // Sign JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET_KEY!,
      { expiresIn: '7d' }
    );

    const { password: _, ...userData } = user.toObject();
    res.status(200).json({ message: 'Google login successful', user: userData, token });
  } catch (err) {
    console.error('Google Login error:', err);
    res.status(500).json({ message: 'Error verifying Google token', error: err });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {

  } catch (error) {
    console.error('Error getting user data:', error);
    res.status(500).json({ message: 'Error getting user data', error: error });

  }
}