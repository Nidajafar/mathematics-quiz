import { NextResponse } from 'next/server';
import dbConnect from "@/app/lib/db"
import User from '@/app/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(request) {
  try {
    // 1. Database se connect karein
    await dbConnect();

    // 2. Frontend ka data nikalein
    const { email, password } = await request.json();

    // 3. Validation check karein
    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email and password are required.' },
        { status: 400 }
      );
    }

    // 4. User ko database mein dhoondein
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return NextResponse.json(
        { message: 'Invalid email or password.' }, // Security reason: kabhi mat batao ke email galat hai ya password, hamesha generic message do
        { status: 401 } // 401 matlab Unauthorized
      );
    }

    // 5. Password match karein
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return NextResponse.json(
        { message: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    // 6. JWT Token generate karein
    // Token ke andar hum user ki ID aur admin status daal rahe hain (Payload)
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET, // Yeh aapki khufia chabi hai jo .env mein hogi
      { expiresIn: '30d' } // Yeh token 30 din tak valid rahega
    );

    // 7. Success response bhejenge token ke saath
    return NextResponse.json(
      {
        message: 'Login successful!',
        token, // Frontend is token ko LocalStorage ya Cookies mein rakh lega
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin,
        },
      },
      { status: 200 } // 200 matlab OK / Success
    );

  } catch (error) {
    console.error('Login API Error:', error);
    return NextResponse.json(
      { message: 'Something went wrong on the server.' },
      { status: 500 }
    );
  }
}