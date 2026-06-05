import { NextResponse } from 'next/server';
import dbConnect from "@/app/lib/db"
import User from '@/app/models/User';
import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    // 1. Database 
    await dbConnect();

    // 2. Frontend 
    const { name, email, password, studentClass } = await request.json();

    
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: 'All fields (name, email, password) are required.' },
        { status: 400 }
      );
    }


    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return NextResponse.json(
        { message: 'User with this email already exists.' },
        { status: 400 }
      );
    }

    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

  
    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      studentClass: studentClass || '9th', // Fallback default selection
      totalPoints: 0 
    });

  
    return NextResponse.json(
      {
        message: 'User registered successfully!',
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          studentClass: newUser.studentClass,
          totalPoints: newUser.totalPoints,
          isAdmin: newUser.isAdmin,
        },
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Register API Error:', error);
    return NextResponse.json(
      { message: 'Something went wrong on the server.' },
      { status: 500 }
    );
  }
}