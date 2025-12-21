const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: ["A. Hyper Text Markup Language", "B. High Text Machine Language", "C. Hyperlinks Text Mark Language"],
        answer: "a",
        hint: "It is used to structure web pages."
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["A. variable", "B. var", "C. int"],
        answer: "b",
        hint: "It is the oldest JS keyword."
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["A. <!-- -->", "B. ##", "C. //"],
        answer: "c",
        hint: "It uses two forward slashes."
    },
    {
        question: "Which method converts text to lowercase?",
        options: ["A. toLower()", "B. toLowerCase()", "C. lowerText()"],
        answer: "b",
        hint: "It ends with the word 'Case'."
    },
    {
        question: "What is the data type of an array in JavaScript?",
        options: ["A. Array", "B. List", "C. Object"],
        answer: "c",
        hint: "Arrays are special types of this."
    }
];

function runQuiz() {
    let score = 0;
    const timeLimit = 10; // seconds per question

    for (let i = 0; i < quizQuestions.length; i++) {
        const q = quizQuestions[i];
        const startTime = Date.now();

        let userAnswer = prompt(
            q.question + "\n\n" +
            q.options.join("\n") +
            `\n\n(You have ${timeLimit} seconds)`
        );

        const timeTaken = (Date.now() - startTime) / 1000;

        if (timeTaken > timeLimit) {
            alert("⏰ Time's up!\nCorrect answer: " + q.answer.toUpperCase());
            continue;
        }

        if (userAnswer && userAnswer.toLowerCase().trim() === q.answer) {
            score++;
            alert("✅ Correct!");
        } else {
            alert(
                "❌ Wrong!\nHint: " + q.hint +
                "\nCorrect answer: " + q.answer.toUpperCase()
            );
        }
    }

    // High score using localStorage
    let highScore = localStorage.getItem("quizHighScore") || 0;

    if (score > highScore) {
        localStorage.setItem("quizHighScore", score);
        alert("🎉 New High Score!");
    }

    // Score-based message
    let message = "";
    if (score === quizQuestions.length) {
        message = "🔥 Excellent! Perfect score!";
    } else if (score >= 3) {
        message = "👍 Good job! Keep practicing.";
    } else {
        message = "📘 Needs improvement. Try again!";
    }

    alert(
        `Quiz Finished!\nYour Score: ${score}/${quizQuestions.length}\nHigh Score: ${localStorage.getItem("quizHighScore")}\n\n${message}`
    );

    // Restart option
    let restart = confirm("Do you want to restart the quiz?");
    if (restart) {
        runQuiz();
    }
}

// Start Quiz
runQuiz();

