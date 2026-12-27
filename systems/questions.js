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
       console.log(questions);
   })
   .catch(function (error) {
        console.error("Failed to load:", error);
   })
}

readJson()