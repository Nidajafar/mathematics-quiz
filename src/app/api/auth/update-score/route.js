import { NextResponse } from 'next/server';
import dbConnect from "@/app/lib/db";
import User from '@/app/models/User';

export async function POST(request) {
  try {
    await dbConnect();
    const { userId, pointsToAdd } = await request.json();

    if (!userId) {
      return NextResponse.json({ message: 'User identity is missing.' }, { status: 400 });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $inc: { totalPoints: pointsToAdd } },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ message: 'User not found.' }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Score synchronized successfully!',
      totalPoints: updatedUser.totalPoints
    }, { status: 200 });

  } catch (error) {
    console.error('Score Update Error:', error);
    return NextResponse.json({ message: 'Internal server error.' }, { status: 500 });
  }
}