let score = 0;  
const threshold = 4;  


document.querySelectorAll('.check-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation(); 

        const cardBack = button.closest('.card-back');
        const userInput = cardBack.querySelector('.user-answer').value.trim().toLowerCase();
        const correctAnswer = cardBack.querySelector('.correct-answer').textContent.trim().toLowerCase();
        const feedback = cardBack.querySelector('.feedback');

        const card = button.closest('.card');

        if (correctAnswer.includes(userInput) && userInput.length > 3) {
            feedback.textContent = "Correct ✅";
            feedback.className = "feedback correct";

            if (!card.classList.contains('scored')) {
                score++;
                card.classList.add('scored');
            }
        } else {
            feedback.textContent = "Incorrect ❌";
            feedback.className = "feedback incorrect";
        }
    });
});


function submitAnswers() {
   
    score = 0;  

    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        const cardBack = card.querySelector('.card-back');
        const userInput = cardBack.querySelector('.user-answer').value.trim().toLowerCase();
        const correctAnswer = cardBack.querySelector('.correct-answer').textContent.trim().toLowerCase();
        const feedback = cardBack.querySelector('.feedback');

        
        if (correctAnswer.includes(userInput) && userInput.length > 3) {
            score++; 
            feedback.textContent = "Correct ✅";  
            feedback.className = "feedback correct";  
        } else {
            feedback.textContent = "Incorrect ❌";  
            feedback.className = "feedback incorrect";  
        }
    });

    
    updateMasteryStatus();  

    
    alert(`You scored ${score} out of ${cards.length}. You are ${score >= threshold ? 'Mastered' : 'Unmastered'}.`);

    
    const submitButton = document.querySelector('button[onclick="submitAnswers()"]');
    submitButton.disabled = true; 
}


function updateMasteryStatus() {
    
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
       
        if (score >= threshold) {
            card.dataset.mastered = "true";  
        } else {
            card.dataset.mastered = "false";  
        }
    });
}