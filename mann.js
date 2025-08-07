const randomWords = [
  "DISNEY",
  "CHEESEBURGER",
  "ROADSIGN",
  "BROTSCHNEIDEMASCHINE",
  "TESLA",
  "ROCK",
  "WIlLIAMAFTON",
  "ZAWARUDO"
];
const chosenword = randomWords[Math.floor(Math.random() * randomWords.length)];
console.log(chosenword);

const input = document.getElementById("input");
input.className = "input";

const empty = document.getElementById("empty");
empty.className = "empty";

  input.style.display = "flex";
  input.style.gap = "10px";
  input.style.position = "absolute";
  input.style.bottom = "500px";
  input.style.left = "100px";
  input.style.fontSize = "30px";
//   input.style.display = "none";
//  let bumblebee=chosenword.split("")
//  const place1 = bumblebee[0]

// console.log(place1)

// for (let i = 0; i <= chosenword.length-1; i++) {

//     const boxElement = document.createElement("div");
//     const letter = document.createTextNode(chosenword[i]);
//     boxElement.appendChild(letter);
//     input.appendChild(boxElement);

// }


// ...existing code...

// 1. Store letter boxes for later access
const letterBoxes = [];

for (let i = 0; i < chosenword.length; i++) {
    const boxElement = document.createElement("div");
    boxElement.textContent = chosenword[i];
    boxElement.style.opacity = "0%"; 
    boxElement.className = "letter-box";
    input.appendChild(boxElement);
    letterBoxes.push(boxElement); 
}


for (let i = 1; i <= chosenword.length; i++){
  const empte = document.createElement("div");
  const underline = document.createTextNode("_");
  empte.appendChild(underline);
  empty.appendChild(empte); 
      empty.style.display = "flex";
      empty.style.position = "absolute";
      empty.style.bottom = "497px";
      empty.style.left = "100px";
      empty.style.textDecoration = "underline";
      empty.style.fontSize = "40px";
      empty.style.gap = "10px";
}



// hangman
const hangman = document.getElementById("hangman");
hangman.className = "hangman";

// head
const head = document.createElement("div");
hangman.appendChild(head);
head.style.width = "50px";
head.style.height = "50px";
head.style.borderRadius = "75px";
head.style.border = "5px solid #000";
head.style.position = "absolute";
head.style.left = "200px";
head.style.top = "100px";
head.style.opacity = "0%";
// body
const body = document.createElement("div");
hangman.appendChild(body);
body.style.width = "6px";
body.style.height = "100px";
body.style.position = "absolute";
body.style.backgroundColor = "#000";
body.style.left = "226px";
body.style.top = "155px";
body.style.opacity = "0%";
// left arm
const Armleft = document.createElement("div");
hangman.appendChild(Armleft);
Armleft.style.width = "7px";
Armleft.style.height = "60px";
Armleft.style.position = "absolute";
Armleft.style.backgroundColor = "#000";
Armleft.style.left = "203px";
Armleft.style.top = "155px";
Armleft.style.transform = "rotate(45deg)";
Armleft.style.opacity = "0%";
// right arm
const Rightarm = document.createElement("div");
hangman.appendChild(Rightarm);
Rightarm.style.width = "7px";
Rightarm.style.height = "60px";
Rightarm.style.position = "absolute";
Rightarm.style.backgroundColor = "#000";
Rightarm.style.left = "248px";
Rightarm.style.top = "155px";
Rightarm.style.transform = "rotate(-45deg)";
Rightarm.style.opacity = "0%";
// left leg
const Leftleg = document.createElement("div");
hangman.appendChild(Leftleg);
Leftleg.style.width = "7px";
Leftleg.style.height = "60px";
Leftleg.style.position = "absolute";
Leftleg.style.backgroundColor = "#000";
Leftleg.style.left = "215px";
Leftleg.style.top = "250px";
Leftleg.style.transform = "rotate(20deg)";
Leftleg.style.opacity = "0%";
// rigth leg
const Rightleg = document.createElement("div");
hangman.appendChild(Rightleg);
Rightleg.style.width = "7px";
Rightleg.style.height = "60px";
Rightleg.style.position = "absolute";
Rightleg.style.backgroundColor = "#000";
Rightleg.style.left = "235px";
Rightleg.style.top = "250px";
Rightleg.style.transform = "rotate(-20deg)";
Rightleg.style.opacity = "0%";

// end of hangman

// keyboard
const keyboard = document.getElementById("keyboard");
keyboard.className = "keyboard";
let incorrect=0;


const letters = ["Q","W","E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L","Z","X","C","V","B","N","M"];

// for (let i = 0; i < letters.length; i++) {
//     const button = document.createElement("button");
//     const letterNode = document.createTextNode(letters[i]);
//     button.appendChild(letterNode);
//     keyboard.appendChild(button);
//     button.addEventListener("click", function() {

//       if (chosenword.split("").includes(letterNode.textContent)) {
        
//         console.log("correct letter");
//       }else{
//         console.log("incorrect letter");
//         incorrect=incorrect + 1;
        
//         if (incorrect >= 1) {
//             updateHangman();
//         }
//         if (incorrect >= 2) {
//             updateHangman();
//         }
//         if (incorrect >= 3) {
//             updateHangman();
//         }
//         if (incorrect >= 4) {
//             updateHangman();
//         }
//         if (incorrect >= 5) {
//             updateHangman();
//         }
//         if (incorrect >= 6) {
//             updateHangman();
//         }
//       }
//     });
    
// }


for (let i = 0; i < letters.length; i++) {
  const button = document.createElement("button");
  const letterNode = document.createTextNode(letters[i]);
  button.appendChild(letterNode);
  keyboard.appendChild(button);
  button.addEventListener("click", function () {
    const guessedLetter = letterNode.textContent;
    let found = false;
    for (let j = 0; j < chosenword.length; j++) {
      if (chosenword[j] === guessedLetter) {
        letterBoxes[j].style.opacity = "100%";
        found = true;
      }
    }
    if (found) {
      console.log("correct letter");
    } else {
      console.log("incorrect letter");
      incorrect = incorrect + 1;
      updateHangman();
    
    }
  });
}


function updateHangman() {
  if (incorrect >= 1) head.style.opacity = "100%";
  if (incorrect >= 2) body.style.opacity = "100%";
  if (incorrect >= 3) Armleft.style.opacity = "100%";
  if (incorrect >= 4) Rightarm.style.opacity = "100%";
  if (incorrect >= 5) Leftleg.style.opacity = "100%";
  if (incorrect >= 6) {
    Rightleg.style.opacity = "100%";
    console.log("Game Over! The word was: " + chosenword);
      alert("game over")
  }
}
// const button = document.createElement("button");
// const waw = document.createTextNode(letters);
// button.appendChild(waw);
// keyboard.appendChild(button);
// uhhuh

// for (let i = 1; i < chosenword.length; i++) {
    
//     if (chosenword[i] === keyboard) {
//         console.log("correct letter");
        
//     }
// }