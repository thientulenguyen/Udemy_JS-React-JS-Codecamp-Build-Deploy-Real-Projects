function rollDice(){
    const numOfDice = document.getElementById("numOfDice").value;
    const diceOutput = document.getElementById("diceOutput");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const images = [];

    for (let x = 0; x < numOfDice; x++) {
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img width="100" height="100" src = "RedDice_img/${value}.png">`);   
    }
    diceOutput.textContent = `Dice: ${values.join(' ')}`;
    diceImages.innerHTML = images.join(' ');
}