let userscorepara=document.querySelector("#user-score");
let compscorepara=document.querySelector("#computer-score");
let choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");

userscore=0;
compscore=0;

//show winner 
const showwinner=(userwin,userchoice,compchoice)=>{
    if (userwin){             //if user win true then update message and score
        userscore++;
        userscorepara.innerText= userscore;

        msg.innerText=`You Win, your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="orange";
    } else{
        compscore++;           //if userwin false then update message and score
        compscorepara.innerText= compscore;
         msg.innerText=`You Losse,${compchoice} beats your ${userchoice}`;
         msg.style.backgroundColor="red";
    }
};

//generate computer choice
const GencompChoice =()=>{                     
    let options=["rock","paper","scissors"];     //array of options
    const randomindex=Math.floor(Math.random() * 3);   //generate random index number 
    return options[randomindex];               // pass index to array and return the index value
};

//draw game
const drawgame=()=>{       
    msg.innerText="game drawn play again";         //update message
    msg.style.backgroundColor="black"
}

const playgame=(userchoice)=>{
    const compchoice = GencompChoice();   //store computer choice in compchoice
    //checkwinner
    if(userchoice===compchoice){           
        drawgame();
    } else{
        let userwin=true;            //check all the conditions
        if(userchoice==="rock"){           
           userwin= compchoice==="paper"? false:true;
        } else if(userchoice==="paper"){
           userwin= compchoice==="rock"? true:false;
        } else{
            userwin=compchoice==="paper"? true:false;
        } showwinner(userwin,userchoice,compchoice);     //call show winner on the basis of userwin status=> true/false
    }
};

//generating user choice
for (let choice of choices){                //take user choice based on the clicked option  
    choice.addEventListener("click",()=>{
        const userchoice= choice.getAttribute("id")
        playgame(userchoice);                   //call playgame and pass the userchoice
    })  
};
