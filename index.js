let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGmaebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turno = true; // playerx, playero

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
// step-5
const resetgame = () =>{
    turno = true;
    enableboxes();
    msgContainer.classList.add("hide");
}
// step-1
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        // console.log("box was clicked");
        if(turno){
            box.innerHTML = "o";
            turno=false;
        }else{
            box.innerHTML = "x";
            turno=true;
        }
        box.disabled = true;

        checkwinner();
    });
});
// step-4
const disableboxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
};


const enableboxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = ""; 
    }
};

// step-3
const showwinner = (winner) => {
    msg.innerText = `Congratulation, winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableboxes();
}

// step-2
const checkwinner = () =>{
    for(let patern of winPatterns){
        // console.log(patern[0],patern[1],patern[2]);
        // console.log(
        //     boxes[patern[0]].innerText,
        //     boxes[patern[1]].innerText,
        //     boxes[patern[2]].innerText   
        // );
        let pos1val = boxes[patern[0]].innerText;
        let pos2val = boxes[patern[1]].innerText;
        let pos3val = boxes[patern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                // console.log("winner",pos1val);

                showwinner(pos1val);
            }
        }
    }
};

newGmaebtn.addEventListener("click",resetgame);
resetBtn.addEventListener("click",resetgame);