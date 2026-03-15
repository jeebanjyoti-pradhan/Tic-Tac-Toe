let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#boat");
let access = document.querySelector(".msg-cont");
let call = document.querySelector("#card");
let win = document.querySelector(".msg");

//Player X & Player Y
let turnO = true;
const winpat = [
	[0, 1, 2],
	[0, 3, 6],
	[0, 4, 8],
	[2, 5, 8],
	[2, 4, 6],
	[1, 4, 7],
	[5, 4, 3],
	[6, 7, 8],
]
const resetGame = () => {
	turn0 = true;
	enableBoxes();
	access.classList.add("hide")
}
//include  that 2 numbers to the boxes
boxes.forEach((box) => {
	box.addEventListener("click", () => {
		if (turnO === true) {
			box.innerText = "O";
			turnO = false;
		} else {
			box.innerText = "X"
			turnO = true;
		}
		box.disabled = "true";
		checkWinner();
	});
});
const disableBoxes = () => {
	for (let box of boxes) {
		box.disabled = true;
	}
}

const enableBoxes = () => {
	for (let box of boxes) {
		box.disabled = false;
		box.innerText = "";
	}
}
const showWinner = (winner) => {
	win.innerText = `Congratulations,Winner is  ${winner}`;
	access.classList.remove("hide");
	disableBoxes();
}
const checkWinner = () => {
	for (let pattern of winpat) {
		//find out positions from patterns. first give them individual index
		let pos1 = boxes[pattern[0]].innerText;
		let pos2 = boxes[pattern[1]].innerText;
		let pos3 = boxes[pattern[2]].innerText;

		if (pos1 != "" && pos2 != "" && pos3 != "") {
			if (pos1 === pos2 && pos2 === pos3) {
				showWinner(pos1);
			}
		}
	}

};

call.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);