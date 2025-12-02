const question = document.getElementById('question');
const answer = document.getElementById('answer');
const addflash = document.getElementById('addflash');
const affichage = document.getElementById('affichage');

let flashcards_test = [];
addflash.addEventListener('click', ()=>{
    let element = {
        question : question.value,
        answer : answer.value,
    }
    flashcards_test.push(element);
    localStorage.setItem("flashcard", JSON.stringify(flashcards_test));
    for(let i=0 ; i<flashcards_test.length; i++){
        console.log("Q : ", flashcards_test[i].question);
        console.log("A : ", flashcards_test[i].answer);
        affichage.innerHTML += `Q : ${flashcards_test[i].question}  \nA : ${flashcards_test[i].answer}`
    }
    question.value = '';
    answer.value = '';
    localStorage.clear();
    affichage.innerHTML = '';
})
