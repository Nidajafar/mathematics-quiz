// 📂 Path: src/app/api/auth/profile/route.js
import { NextResponse } from 'next/server';
import dbConnect from "@/app/lib/db";
import User from '@/app/models/User';

export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('id');

    if (!userId) {
      return NextResponse.json({ message: 'User ID is required.' }, { status: 400 });
    }

    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return NextResponse.json({ message: 'User not found.' }, { status: 404 });
    }

    return NextResponse.json({ user }, { status: 200 });

  } catch (error) {
    console.error('Profile Fetch Error:', error);
    return NextResponse.json({ message: 'Internal server error.' }, { status: 500 });
  }
}