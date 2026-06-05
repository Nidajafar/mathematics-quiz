import { NextResponse } from 'next/server';
import dbConnect from "@/app/lib/db"
import User from '@/app/models/User';
import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    // 1. Database se connect karein
    await dbConnect();

    // 2. Frontend se aane wale data ko parse (extract) karein
    const { name, email, password, studentClass } = await request.json();

    // 3. Simple Validation check karein
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: 'All fields (name, email, password) are required.' },
        { status: 400 }
      );
    }

    // 4. Check karein ke user pehle se register to nahi hai
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return NextResponse.json(
        { message: 'User with this email already exists.' },
        { status: 400 }
      );
    }

    // 5. Password ko secure (Hash) karein
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 6. Naya User database mein create karein (With default 0 PTS Engine)
    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      studentClass: studentClass || '9th', // Fallback default selection
      totalPoints: 0 // 🚀 Force system calibration to starting 0 PTS
    });

    // 7. Success response bhejenge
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