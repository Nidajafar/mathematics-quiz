import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai'; // 🚀 Latest Google SDK
import dbConnect from "@/app/lib/db";
import Question from '@/app/models/Question';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request) {
  try {
    await dbConnect();

    // Frontend se difficulty level, student class aur target chapter/topic lein
    const { difficulty, studentClass, chapterName } = await request.json();
    
    const selectedDifficulty = difficulty || 'Medium';
    const currentClass = studentClass || '9th'; 
    const currentChapter = chapterName || 'Random Comprehensive Track';

    let points = 20;
    if (selectedDifficulty === 'Easy') points = 10;
    if (selectedDifficulty === 'Hard') points = 30;

    // 🧠 SYSTEM PROMPT: Perfect LaTeX notation generate karne ke liye instructed
    const prompt = `
      You are an elite Mathematics Professor specializing strictly in the Pakistani Educational Curriculum (PCTB - Punjab Textbook Board, FBISE - Federal Board, and Sindh Textbook Board).
      
      Generate exactly ONE conceptual multiple-choice question tailored specifically for:
      - Class Matrix Level: ${currentClass} Mathematics
      - Specific Chapter/Topic Target: ${currentChapter}
      - Complexity Standard: ${selectedDifficulty}

      CRITICAL SYLLABUS DIRECTIVES FOR PAKISTANI TEXTBOOKS:
      1. For 9th Class: Focus rigorously on Matrices & Determinants, Logarithms, Algebraic Expressions, Linear Equations, or basic Geometry.
      2. For 10th Class: Focus on Quadratic Equations, Variations, Partial Fractions, Basic Sets & Functions, or Trigonometric ratios.
      3. For 11th Class (FSc Part 1): Focus on Complex Numbers, Matrix Operations, Sequences & Series, Permutations/Combinations, Mathematical Induction, or Trigonometric Identities.
      4. For 12th Class (FSc Part 2): Focus on Limits and Functions, Differentiation theorems, Integration concepts, Introduction to Analytic Geometry, Linear Inequalities, or Vectors.

      CRITICAL FORMATTING & NOTATION RULE:
      - Always wrap ALL mathematical expressions, variables, algebraic notations, symbols, roots, or equations inside single dollar signs like $...$ (e.g., $x^2$ or $\\log_a x$).
      - Double escape all LaTeX backslashes inside JSON strings (e.g., write \\\\log instead of \\log, and \\\\omega instead of \\omega).
      - You must return the response EXACTLY as a valid raw JSON object. No markdown wrappers, no backticks, no conversational text.

      The JSON structure must match this scheme exactly:
      {
        "questionText": "The actual conceptual math problem statement formatted with $...$ for equations. Example: If $\\\\log_a x = 2$ and $\\\\log_a y = 3$, then find the value of $\\\\log_a (x^2 y^3)$",
        "options": ["Option A string", "Option B string", "Option C string", "Option D string"],
        "correctAnswer": "The exact correct answer string matching one element within options"
      }
    `;

    // Production ready Gemini stable engine
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite', 
      contents: prompt,
    });

    let rawText = response.text.trim();

    if (rawText.startsWith('```')) {
      rawText = rawText.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
    }

    const parsedData = JSON.parse(rawText);

    // Database structure compilation
    const savedQuestion = await Question.create({
      questionText: parsedData.questionText,
      options: parsedData.options,
      correctAnswer: parsedData.correctAnswer,
      difficulty: selectedDifficulty,
      points: points
    });

    return NextResponse.json(
      {
        message: 'Pakistani Syllabus AI Question generated and cached successfully!',
        question: savedQuestion
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Gemini AI Generation Error:', error);
    return NextResponse.json(
      { message: 'Failed to generate curriculum math question from AI. Please try again.' },
      { status: 500 }
    );
  }
}