document.addEventListener('DOMContentLoaded', () => {
    // Array of 50 questions, each with a sentence, a blank, the base word, and the correct answer.
    const questions = [
        // You can use the questions from the images you provided and add more.
        { sentence: "The amusement park is a popular _________ for children in summer.", word: "attract", answer: "attraction" },
        { sentence: "They are glad to move into a new house with _________ surroundings.", word: "please", answer: "pleasant" },
        { sentence: "To have a successful gala, we spent weeks _________ for the music performances.", word: "prepare", answer: "preparing" },
        { sentence: "_________ the new employee finished the project ahead of schedule.", word: "amaze", answer: "Amazingly" },
        { sentence: "The students had a beneficial meeting with leading _________ on conservation.", word: "science", answer: "scientists" },
        { sentence: "Climate change has caused _________ storms around the world.", word: "damage", answer: "damaging" },
        { sentence: "Her father learned that the house was for sale through an _________.", word: "advertise", answer: "advertisement" },
        { sentence: "Physical exercise is _________ to our health.", word: "benefit", answer: "beneficial" },
        { sentence: "In the speaking examination, answers are presented _________ on tape.", word: "oral", answer: "orally" },
        { sentence: "She’s just had an article _________ in the Tuoi Tre.", word: "publish", answer: "published" },
        { sentence: "Tsunami is a natural _________ that can cause great damage.", word: "disastrous", answer: "disaster" },
        { sentence: "I like watching the news on TV every day because it's very _________.", word: "inform", answer: "informative" },
        { sentence: "AI like ChatGPT is believed to be _________ in the search of information.", word: "benefit", answer: "beneficial" },
        { sentence: "Minh Thu, the youngest _________ won the special prize for “Promising Voice”.", word: "contest", answer: "contestant" },
        { sentence: "The earthquake in Turkey destroyed several villages and many people became _________.", word: "home", answer: "homeless" },
        { sentence: "_________ all buildings in Sweden have been heated by solar energy.", word: "near", answer: "Nearly" },
        { sentence: "In _________ we really need to do something about our neighborhood.", word: "conclude", answer: "conclusion" },
        { sentence: "I spent some time _________ because I just didn't know which website was useful for me.", word: "surf", answer: "surfing" },
        { sentence: "Food _________ is necessary for a camping tip.", word: "prepare", answer: "preparation" },
        { sentence: "Mr. Tam is a well- qualified and _________ teacher.", word: "experience", answer: "experienced" },
        { sentence: "We need to _________ our house to welcome the new year.", word: "beauty", answer: "beautify" },
        { sentence: "_________ communication is essential to better mutual understanding.", word: "effect", answer: "Effective" },
        { sentence: "Thanks to my dad’s _________, I now feel confident for the coming contest.", word: "assist", answer: "assistance" },
        { sentence: "She _________ passed the test without having any difficulties.", word: "succeed", answer: "successfully" },
        // You would add 26 more questions here
    ];

    const questionsList = document.getElementById('questions-list');
    const quizForm = document.getElementById('quiz-form');
    const resultsDiv = document.getElementById('results');
    const scoreDisplay = document.getElementById('score-display');
    const submitBtn = document.getElementById('submit-btn');
    const restartBtn = document.getElementById('restart-btn');
    const cartoonContainer = document.getElementById('cartoon-container');

    // Dynamically generate question list
    function createQuestions() {
        questions.forEach((q, index) => {
            const listItem = document.createElement('li');
            const questionNumber = index + 1;
            listItem.innerHTML = `
                <span class="question-text">${questionNumber}. ${q.sentence.replace('_________', '<input type="text" class="answer-input" data-index="' + index + '">')}</span>
                <span class="word-hint">(${q.word})</span>
            `;
            questionsList.appendChild(listItem);
        });
    }

    // Handle form submission
    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let score = 0;
        const inputs = document.querySelectorAll('.answer-input');
        
        inputs.forEach(input => {
            const index = input.dataset.index;
            const userAnswer = input.value.trim().toLowerCase();
            const correctAnswer = questions[index].answer.toLowerCase();
            const listItem = input.closest('li');
            
            if (userAnswer === correctAnswer) {
                score++;
                listItem.classList.add('correct');
                listItem.classList.remove('incorrect');
            } else {
                listItem.classList.add('incorrect');
                listItem.classList.remove('correct');
                // Optional: show correct answer
                const correctAnswerSpan = document.createElement('span');
                correctAnswerSpan.textContent = `Correct answer: ${questions[index].answer}`;
                correctAnswerSpan.style.color = 'green';
                correctAnswerSpan.style.marginLeft = '10px';
                listItem.appendChild(correctAnswerSpan);
            }
            input.disabled = true;
        });

        const totalQuestions = questions.length;
        scoreDisplay.textContent = `${score}/${totalQuestions}`;
        
        // Show results and animations
        resultsDiv.style.display = 'block';
        resultsDiv.classList.add('scale-out');
        submitBtn.style.display = 'none';
        
        displayCartoonFeedback(score, totalQuestions);
        restartBtn.style.display = 'inline-block';
    });

    // Display cartoon and animated feedback
    function displayCartoonFeedback(score, total) {
        let cartoonHTML = '';
        let message = '';
        const percentage = (score / total) * 100;
        
        if (percentage === 100) {
            cartoonHTML = '<img src="https://i.ibb.co/L5k6Y5P/celebrate.gif" alt="A cartoon character celebrating with confetti.">';
            message = '🎉 Amazing! You got a perfect score! Keep up the great work!';
        } else if (percentage >= 70) {
            cartoonHTML = '<img src="https://i.ibb.co/3s2t34Y/thumbs-up.gif" alt="A cartoon character giving a thumbs up.">';
            message = '👍 Great job! You\'re doing really well. Keep practicing!';
        } else if (percentage >= 40) {
            cartoonHTML = '<img src="https://i.ibb.co/nC1RzQp/thinking.gif" alt="A cartoon character thinking.">';
            message = '🤔 Not bad! Review the questions you missed and try again.';
        } else {
            cartoonHTML = '<img src="https://i.ibb.co/b3S0044/practice.gif" alt="A cartoon character studying.">';
            message = '💡 Don\'t give up! This is a great chance to learn. Study hard and try again!';
        }

        cartoonContainer.innerHTML = cartoonHTML + `<p>${message}</p>`;
    }

    // Reset the quiz
    restartBtn.addEventListener('click', () => {
        resultsDiv.style.display = 'none';
        submitBtn.style.display = 'inline-block';
        questionsList.innerHTML = ''; // Clear previous questions and results
        createQuestions();
    });

    // Initial load
    createQuestions();
});