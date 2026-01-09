document.addEventListener('DOMContentLoaded', () => {
    let currentQuestionIndex = 0;
    let score = 0;
    let userAnswers = new Array(chatQuizData.length).fill(null);

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const currentNumSpan = document.getElementById('current-question-num');
    const progressBar = document.getElementById('progress-fill');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    const finalScoreSpan = document.getElementById('final-score');
    const feedbackText = document.getElementById('feedback-text');

    function loadQuestion(index) {
        const question = chatQuizData[index];
        questionText.textContent = question.q;
        currentNumSpan.textContent = index + 1;

        // Update progress
        const progress = ((index + 1) / chatQuizData.length) * 100;
        progressBar.style.width = `${progress}%`;

        optionsContainer.innerHTML = '';
        question.options.forEach((option, i) => {
            const btn = document.createElement('div');
            btn.classList.add('option-btn');
            btn.textContent = option;

            if (userAnswers[index] === i) {
                btn.classList.add('selected');
            }

            btn.addEventListener('click', () => {
                selectOption(i);
            });
            optionsContainer.appendChild(btn);
        });

        // Button states
        prevBtn.style.visibility = index === 0 ? 'hidden' : 'visible';
        nextBtn.textContent = index === chatQuizData.length - 1 ? 'ส่งคำตอบ' : 'ถัดไป';
    }

    function selectOption(optionIndex) {
        userAnswers[currentQuestionIndex] = optionIndex;
        // Re-render options to show selection
        const options = optionsContainer.children;
        for (let i = 0; i < options.length; i++) {
            options[i].classList.remove('selected');
            if (i === optionIndex) {
                options[i].classList.add('selected');
            }
        }
    }

    prevBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            loadQuestion(currentQuestionIndex);
        }
    });

    nextBtn.addEventListener('click', () => {
        // Check if answered
        if (userAnswers[currentQuestionIndex] === null) {
            alert('กรุณาเลือกคำตอบก่อนทำข้อถัดไป');
            return;
        }

        if (currentQuestionIndex < chatQuizData.length - 1) {
            currentQuestionIndex++;
            loadQuestion(currentQuestionIndex);
        } else {
            finishQuiz();
        }
    });

    function finishQuiz() {
        score = 0;
        userAnswers.forEach((ans, index) => {
            if (ans === chatQuizData[index].answer) {
                score++;
            }
        });

        quizScreen.style.display = 'none';
        resultScreen.style.display = 'block';
        finalScoreSpan.textContent = score;

        // Feedback based on score
        const percentage = (score / chatQuizData.length) * 100;
        if (percentage >= 80) {
            feedbackText.textContent = "ยอดเยี่ยมมาก! คุณเป็นผู้เชี่ยวชาญด้าน AI เพื่อการศึกษา";
            feedbackText.style.color = "#4ade80";
        } else if (percentage >= 60) {
            feedbackText.textContent = "ทำได้ดี! คุณมีความเข้าใจพื้นฐานที่ดีเยี่ยม";
            feedbackText.style.color = "#fbbf24";
        } else {
            feedbackText.textContent = "พยายามอีกนิด! ลองทบทวนบทเรียนแล้วกลับมาทำใหม่นะ";
            feedbackText.style.color = "#f87171";
        }
    }

    // Initialize
    if (chatQuizData && chatQuizData.length > 0) {
        loadQuestion(0);
    } else {
        questionText.textContent = "ไม่พบข้อมูลแบบทดสอบ";
    }
});
