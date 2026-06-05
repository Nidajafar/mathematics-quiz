import { NextResponse } from 'next/server';
import dbConnect from "@/app/lib/db"
import User from '@/app/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(request) {
  try {
    // 1. Database
    await dbConnect();

    // 2. Frontend 
    const { email, password } = await request.json();

    // 3. Validation 
    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email and password are required.' },
        { status: 400 }
      );
    }

  
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return NextResponse.json(
        { message: 'Invalid email or password.' }, // Security reason: 
        { status: 401 } // 401  Unauthorized
      );
    }

    // 5. Password match 
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return NextResponse.json(
        { message: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET, 
      { expiresIn: '30d' } 
    );

    
    return NextResponse.json(
      {
        message: 'Login successful!',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin,
        },
      },
      { status: 200 } // 200 OK / Success
    );

  } catch (error) {
    console.error('Login API Error:', error);
    return NextResponse.json(
      { message: 'Something went wrong on the server.' },
      { status: 500 }
    );
  }
}