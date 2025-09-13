



const result = document.querySelector('.result')
const wins = document.getElementById('wins')
const loss = document.getElementById('loss')
const draws = document.getElementById('draws')

let winCount = 0;
let lossCount = 0;
let drawCount = 0; // corrigido para bater com o que usa depois

const clickSound = document.getElementById('clickSound');

const PlayHuman = (humanChoice) => {
    console.log('Humano escolheu ' + humanChoice);

    const machineChoice = PlayMachine();
    console.log('Máquina escolheu ' + machineChoice);

    PlayThegame(humanChoice, machineChoice);
};

const PlayMachine = () => {
    const choices = ['Pedra', 'Papel', 'Tesoura']
    const randomNumber = Math.floor(Math.random() * 3)
    return choices[randomNumber];
}

const PlayThegame = (human, machine) => {
    if (human === machine) {
        result.innerHTML = `Empate! 🤝<br>Você: ${human} | Alexa: ${machine}`;
        drawCount++;
        draws.textContent = drawCount;
    } else if (
        (human === 'Papel' && machine === 'Pedra') ||
        (human === 'Pedra' && machine === 'Tesoura') || // corrigido
        (human === 'Tesoura' && machine === 'Papel')
    ) {
        result.innerHTML = `Você venceu! 🎉<br>Você: ${human} | Alexa: ${machine}`;
        winCount++;
        wins.textContent = winCount;
    } else {
        result.innerHTML = `Você perdeu 😢<br>Você: ${human} | Alexa: ${machine}`;
        lossCount++;
        loss.textContent = lossCount; // corrigido para "loss"
    }
};

const PlayHuman2 = (humanChoice) => {
    clickSound.play();
    const machineChoice = PlayMachine();
    PlayThegame(humanChoice, machineChoice);
};
