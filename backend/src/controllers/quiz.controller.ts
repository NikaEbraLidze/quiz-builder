import { Request, Response } from "express";
import {
  createQuizService,
  fetchAllQuizzes,
  fetchQuizById,
  removeQuizById,
} from "../services/quiz.service.js";

// Create a new quiz
export const createQuiz = async (req: Request, res: Response) => {
  console.log("REQ BODY:", req.body);
  try {
    const { quizName, questions } = req.body;

    // Call service that inserts quiz + questions into DB
    const quizId = await createQuizService(quizName, questions);

    return res.status(201).json({
      success: true,
      message: "Quiz created successfully",
      data: { quizId },
    });
  } catch (err) {
    // Catch DB or server errors
    return res.status(500).json({
      success: false,
      message: "Failed to create quiz",
    });
  }
};

// Get all quizzes with number of questions
export const getQuizzes = async (req: Request, res: Response) => {
  try {
    const quizzes = await fetchAllQuizzes();
    res.status(200).json({ success: true, data: quizzes });
  } catch {
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch quizzes" });
  }
};

// Get one quiz by ID with all its questions and options
export const getQuizById = async (req: Request, res: Response) => {
  const quiz = await fetchQuizById(req.params.id);
  if (!quiz)
    return res.status(404).json({ success: false, message: "Quiz not found" });
  res.status(200).json({ success: true, data: quiz });
};

// Delete quiz by ID
export const deleteQuiz = async (req: Request, res: Response) => {
  await removeQuizById(req.params.id);
  res.status(200).json({ success: true, message: "Quiz deleted successfully" });
};
