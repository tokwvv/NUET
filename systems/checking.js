
const checkButton = document.getElementById('check-btn')

checkButton.addEventListener('click', function (event) {
    const selectedOption = document.querySelector('.options input[type=radio]:checked')
    if (selectedOption) {
        console.log(selectedOption.value)
    }
    else {
        console.log("no option chosen")
    }
})
