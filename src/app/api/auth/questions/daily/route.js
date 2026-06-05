import { NextResponse } from 'next/server';
import dbConnect from "@/app/lib/db";
import User from '@/app/models/User';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function GET(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    // 🚀 1. Fetching studentClass from query parameters
    const studentClass = searchParams.get('studentClass') || '9th'; 

    if (!userId) {
      return NextResponse.json({ message: 'Identity required.' }, { status: 400 });
    }

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ message: 'User matrix not found.' }, { status: 404 });
    }

    // 🕒 Check if already attempted today
    const todayStr = new Date().toDateString();
    if (user.lastDailyAttempt) {
      const lastAttemptDate = new Date(user.lastDailyAttempt).toDateString();
      if (todayStr === lastAttemptDate) {
        return NextResponse.json({ 
          hasPlayedToday: true, 
          message: "You have already completed today's daily arena streak challenge!" 
        }, { status: 200 });
      }
    }

    // 🧠 2. DYNAMIC PROMPT: Embedded studentClass directly into AI logic
    const prompt = `
      You are an expert Math teacher creating a "Daily Arena Challenge" for a student currently in ${studentClass} grade (Pakistan Curriculum context).
      Generate ONE high-stakes, interesting mathematics multiple-choice question strictly appropriate for ${studentClass} grade syllabus.
      
      CRITICAL REQUIREMENT:
      - The difficulty level must perfectly match ${studentClass} grade standards. Do NOT give advanced calculus to 9th/10th grade.
      - Use standard LaTeX for formulas, enclosed in $ for inline (e.g., $f(x) = x^2$) or $$ for blocks.
      - Provide exactly 4 options.
      - Output MUST be valid JSON and ONLY JSON, matching this structure perfectly:
      {
        "questionText": "Question description with LaTeX here",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "The exact matching string of the correct option",
        "points": 50
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const cleanJsonText = response.text.trim();
    const dailyChallengeQuestion = JSON.parse(cleanJsonText);

    return NextResponse.json({ 
      hasPlayedToday: false, 
      question: dailyChallengeQuestion 
    }, { status: 200 });

  } catch (error) {
    console.error("Gemini Daily Challenge Generation Failure:", error);
    
    // 🛟 Grade-specific safe fallback logic
    let fallbackQuestion = {
      questionText: "If Matrix $A = \\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$, calculate its determinant $\\det(A)$.",
      options: ["2", "10", "6", "5"],
      correctAnswer: "2",
      points: 50
    };

    if (studentClass === '12th') {
      fallbackQuestion = {
        questionText: "Find the derivative of $f(x) = x^3 + 2x$ with respect to $x$.",
        options: ["$3x^2 + 2$", "$3x + 2$", "$x^2 + 2$", "$3x^2$"],
        correctAnswer: "$3x^2 + 2$",
        points: 50
      };
    }

    return NextResponse.json({ 
      hasPlayedToday: false, 
      question: fallbackQuestion,
      note: "Served from safe local matrix backup."
    }, { status: 200 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const { userId, isCorrect, points } = await request.json();
    const pointsToAdd = isCorrect ? points : 0;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { 
        $inc: { totalPoints: pointsToAdd, dailyStreak: isCorrect ? 1 : 0 },
        $set: { lastDailyAttempt: new Date() }
      },
      { new: true }
    );

    return NextResponse.json({ 
      message: "Daily Challenge logged successfully.", 
      totalPoints: updatedUser.totalPoints,
      streak: updatedUser.dailyStreak
    }, { status: 200 });

  } catch (error) {
    console.error("Daily Sync Error:", error);
    return NextResponse.json({ message: "Internal server sync failure." }, { status: 500 });
  }
}