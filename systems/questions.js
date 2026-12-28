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
        task.textContent = questions[0].given
        question.textContent = questions[0].question
        formula.textContent = questions[0].formula
        options.forEach((span, index) => {
            span.textContent = questions[0].options[index];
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
