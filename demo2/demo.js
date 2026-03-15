let randomNumber = Math.floor(Math.random()*10)+1;

function checkNumber()
{
let userGuess = document.getElementById("guess").value;

if(userGuess == randomNumber)
{
document.getElementById("result").innerHTML = "🎉 Correct! You Won!";
}
else
{
document.getElementById("result").innerHTML = "❌ Wrong! Try Again";
}
}