let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn= document.querySelector("#new-gamebtn")
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg")

let winpatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]
let turno=true;

boxes.forEach((box)=>{
    box.addEventListener(("click"),()=>{
     if(turno==true){
        box.innerText="O";
        turno=false;
     }
     else{
        box.innerText="X";
        turno=true;
     }
     box.disabled=true;
     checkwinner();
     
    })
})

const resetgame=()=>{
    turno=true;
    msgcontainer.classList.add("hide");
    enableboxes();
}

const disableboxes=()=>{
  for(let box of boxes){
    box.disabled=true;
  }
}

const enableboxes=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText="";
    } 
}

const showwinner=(winner)=>{
    msg.innerText=`Congratulations Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();

}

const checkwinner=()=>{
    for(pattern of winpatterns){
    let pos1val= boxes[pattern[0]].innerText;
    let pos2val= boxes[pattern[1]].innerText;
    let pos3val= boxes[pattern[2]].innerText;

    if(pos1val !="" && pos2val !="" && pos3val !=""){
        if(pos1val===pos2val && pos2val === pos3val){
            showwinner(pos1val);
        }
    }
    }
    }

resetbtn.addEventListener("click",resetgame);
newgamebtn.addEventListener("click", resetgame);