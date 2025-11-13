//DICE ROLLER PROGRAM

function rollDice(){
    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const images = [];

    for(let i = 0; i < numOfDice; i++){
        //random number between 1 and 6
        const value = Math.floor(Math.random()*6)+1;
        values.push(value);
        images.push(`<img src="diceImages/${value}.jpg">`);
        
    }
     diceResult.textContent = `dice: ${values.join(', ')}`;
     diceImages.innerHTML = images.join('');
}