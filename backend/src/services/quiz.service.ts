import { db } from "../utils/db.js";

// create quizzes
export const createQuizService = async (quizName: string, questions: any[]) => {
  const client = await db.connect();
  try {
    await client.query("BEGIN");

    const quizResult = await client.query(
      "INSERT INTO quizzes (name) VALUES ($1) RETURNING id",
      [quizName]
    );
    const quizId = quizResult.rows[0].id;

    for (const q of questions) {
      const questionResult = await client.query(
        `INSERT INTO questions (quiz_id, text, type, boolean_answer, text_answer, checkbox_correct_answers)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
        [
          quizId,
          q.questionText,
          q.type,
          q.booleanAnswer ?? null,
          q.textAnswer ?? null,
          q.checkboxCorrectAnswers ?? [],
        ]
      );

      const questionId = questionResult.rows[0].id;

      if (q.type === "checkbox" && q.checkboxOptions) {
        for (const opt of q.checkboxOptions) {
          await client.query(
            "INSERT INTO options (question_id, text) VALUES ($1, $2)",
            [questionId, opt.text]
          );
        }
      }
    }

    await client.query("COMMIT");
    return quizId;
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("DB ERROR:", err);
    throw err;
  } finally {
    client.release();
  }
};

// Fetch all quizzes with question count
export const fetchAllQuizzes = async () => {
  const result = await db.query(`
    SELECT q.id, q.name, COUNT(ques.id) as question_count
    FROM quizzes q
    LEFT JOIN questions ques ON q.id = ques.quiz_id
    GROUP BY q.id
    ORDER BY q.id DESC
  `);
  return result.rows;
};

// Fetch single quiz with questions and options
export const fetchQuizById = async (id: string) => {
  const quizResult = await db.query("SELECT * FROM quizzes WHERE id = $1", [
    id,
  ]);
  if (quizResult.rows.length === 0) return null;

  const questionsResult = await db.query(
    "SELECT * FROM questions WHERE quiz_id = $1",
    [id]
  );

  for (const q of questionsResult.rows) {
    if (q.type === "checkbox") {
      const optionsResult = await db.query(
        "SELECT * FROM options WHERE question_id = $1",
        [q.id]
      );
      q.options = optionsResult.rows;
    }
  }

  return {
    ...quizResult.rows[0],
    questions: questionsResult.rows,
  };
};

// Delete quiz
export const removeQuizById = async (id: string) => {
  await db.query("DELETE FROM quizzes WHERE id = $1", [id]);
};
