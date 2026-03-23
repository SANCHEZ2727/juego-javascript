let userScore = 0;
let computerScore = 0;

function play(userChoice) {
    const choices = ['piedra', 'papel', 'tijera'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    // aqui actualiza la pantalla
    document.getElementById('user-choice').innerText = `Tú elegiste: ${userChoice.toUpperCase()}`;
    document.getElementById('computer-choice').innerText = `La PC eligió: ${computerChoice.toUpperCase()}`;
    
    const outcomeElement = document.getElementById('outcome');
    
    // Determina quie es el ganador
    if (userChoice === computerChoice) {
        outcomeElement.innerText = "¡Es un empate! 🤝";
        outcomeElement.style.color = "gray";
    } else if (
        (userChoice === 'piedra' && computerChoice === 'tijera') ||
        (userChoice === 'papel' && computerChoice === 'piedra') ||
        (userChoice === 'tijera' && computerChoice === 'papel')
    ) {
        outcomeElement.innerText = "¡Ganaste! 🎉";
        outcomeElement.style.color = "green";
        userScore++;
    } else {
        outcomeElement.innerText = "Perdiste... 🤖";
        outcomeElement.style.color = "red";
        computerScore++;
    }
    
    // Actualizar marcador
    document.getElementById('user-score').innerText = userScore;
    document.getElementById('computer-score').innerText = computerScore;

    // fin del programa
}