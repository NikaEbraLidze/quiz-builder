# 📝 Quiz Builder App

This is a Full Stack application where you can create quizzes, add questions of different types (boolean, input, checkbox), and save them in a PostgreSQL database.

---

## 🚀 Setup & Installation

### 1. Clone & Install Dependencies

```bash
git clone <repo-url>
cd <repo-folder>
```

Frontend:
cd frontend
npm install
npm run dev

Backend:
cd backend
npm install
npm run dev

### 2. Setup Database (PostgreSQL)

    Create a new PostgreSQL database (using pgAdmin or psql CLI).
    Run the following SQL:

        CREATE TABLE quizzes (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE questions (
            id SERIAL PRIMARY KEY,
            quiz_id INT REFERENCES quizzes(id) ON DELETE CASCADE,
            text TEXT NOT NULL,
            type VARCHAR(20) NOT NULL, -- 'boolean' | 'input' | 'checkbox'
            boolean_answer BOOLEAN,
            text_answer TEXT,
            checkbox_correct_answers TEXT[] DEFAULT '{}'
        );

        CREATE TABLE options (
            id SERIAL PRIMARY KEY,
            question_id INT REFERENCES questions(id) ON DELETE CASCADE,
            text TEXT NOT NULL
        );

    Create a .env file in the backend directory:
    DB_URL=postgresql://<user>:<password>@localhost:5432/<database_name>
    PORT=5000

    Make sure your PostgreSQL server is running.

### 3. Start Frontend & Backend

    Run frontend and backend in separate terminals:

    # Terminal 1

        cd backend
        npm run dev

    # Terminal 2

        cd frontend
        npm run dev

Frontend will start by default at http://localhost:5173
Backend will start by default at http://localhost:5000

### 4. 🧪 Creating a Sample Quiz

Open your browser and go to http://localhost:5173.
Click the + Create a new quiz button.
Enter a quiz name.
Select the question type (boolean / input / checkbox).
Click Add question.
Enter the question text and the correct answer.
Optionally, add more questions.
Click Create — the quiz will be saved to the database.
