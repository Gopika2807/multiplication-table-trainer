var tableNumber = 2;
var randomNumber = 1;

var correct = 0;
var wrong = 0;

var answered = false;

function nextQuestion() {

    tableNumber = document.getElementById("table").value;

    randomNumber = Math.floor(Math.random() * 12) + 1;

    document.getElementById("question").innerHTML =
        tableNumber + " × " + randomNumber + " = ?";

    document.getElementById("answer").value = "";

    document.getElementById("result").innerHTML = "";

    document.getElementById("result").className = "";

    answered = false;
}


function checkAnswer() {

    if (answered == true) {
        return;
    }

    var userAnswer = document.getElementById("answer").value;

    if (userAnswer == "") {
        document.getElementById("result").innerHTML =
            "Please enter your answer";

        document.getElementById("result").className = "wrong";

        return;
    }

    var correctAnswer = tableNumber * randomNumber;

    if (userAnswer == correctAnswer) {

        document.getElementById("result").innerHTML =
            "Correct Answer! Well done!";

        document.getElementById("result").className = "correct";

        correct = correct + 1;

        document.getElementById("correct").innerHTML = correct;

    } else {

        document.getElementById("result").innerHTML =
            "Wrong! Correct answer is " + correctAnswer;

        document.getElementById("result").className = "wrong";

        wrong = wrong + 1;

        document.getElementById("wrong").innerHTML = wrong;
    }

    answered = true;
}

function resetGame() {

    correct = 0;
    wrong = 0;

    document.getElementById("correct").innerHTML = 0;

    document.getElementById("wrong").innerHTML = 0;

    nextQuestion();
}


nextQuestion();