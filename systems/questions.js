let questions = [];

function readJson () {
   fetch('question_bank/math.json')
   .then(response => {
       if (!response.ok) {
           throw new Error("HTTP error " + response.status);
       }
       return response.json();
   })
   .then(json => {
        questions = json;
        task.textContent = questions[questionPosition].given
        question.textContent = questions[questionPosition].question
        formula.textContent = questions[questionPosition].formula
        options.forEach((span, index) => {
            span.textContent = questions[questionPosition].options[index];
        });
   })
   .catch(function (error) {
        console.error("Failed to load:", error);
   })
}



let options = document.querySelectorAll('.options span');
let question = document.getElementById('Qst')
let task = document.getElementById('Tsk')
let formula = document.getElementById('Frml')

readJson()
