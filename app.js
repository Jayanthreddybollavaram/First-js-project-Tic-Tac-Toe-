
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-button");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Reset the game
const resetGame = () => {
    turn0 = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

// Disable all boxes
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Enable all boxes
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// Display winner message
const showWinnerMsg = (message) => {
    msgContainer.classList.remove("hide");
    msg.innerText = `Congratulations! ${message}`;
};

// Check winner
const checkWinner = () => {

    for (let combination of winningCombinations) {

        let pos1 = boxes[combination[0]].innerText;
        let pos2 = boxes[combination[1]].innerText;
        let pos3 = boxes[combination[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {

            showWinnerMsg(`${pos1} wins!`);
            disableBoxes();
            return true;
        }
    }

    // Check draw
    let isDraw = [...boxes].every((box) => box.innerText !== "");

    if (isDraw) {
        showWinnerMsg("It's a Draw!");
        disableBoxes();
        return true;
    }

    return false;
};

// Handle box clicks
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        box.innerText = turn0 ? "X" : "O";

        box.disabled = true;

        turn0 = !turn0;

        checkWinner();

    });

});


newBtn.addEventListener("click", resetGame);

resetBtn.addEventListener("click", resetGame);
