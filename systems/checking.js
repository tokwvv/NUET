
const checkButton = document.getElementById('check-btn')

checkButton.addEventListener('click', function (event) {
    const selectedOption = document.querySelector('.options input[type=radio]:checked')
    const currentQuestion = questions[questionPosition]
    const currentAnswer = currentQuestion.answer

    if (!selectedOption) {
        console.log("no option chosen")
        return
    }
    const selectedValue = Number(selectedOption.value)
    const isCorrect = (selectedValue === currentAnswer)

    const rightLabel = document.querySelector(`.options input[value="${currentAnswer}"]`).closest('label')
    rightLabel.classList.add('correct')
    
    if (!isCorrect) {
        const wrongLabel = selectedOption.closest('label')
        wrongLabel.classList.add('wrong')
    }
    
})