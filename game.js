
let usercore = 0;
let comcore = 0;
const choices = document.querySelectorAll(".ch");
const msg = document.querySelector("#msg");
const userscore = document.querySelector("#user-s");
const comscore = document.querySelector("#com-s");
 const gcomch = ()=>{
    let options = ["rock","paper" , "scissor"];
    const randidx= Math.floor(Math.random()*3);
    return options[randidx];
 }

 const showwinner = (userwin) =>{
    if(userwin){
       usercore++;
       userscore.innerText=usercore;
        msg.innerText = "You win!";
        msg.style.backgroundColor = "green";
        
    }
    else{
       comcore++;
       comscore.innerText = comcore;
         msg.innerText = "You lose!";
          msg.style.backgroundColor = "red";
    }
 }
const playgame = (userch)=>{
console.log("user choice : " , userch);
const compch = gcomch();
console.log("comp choice = ",compch);  
if(userch === compch){
    console.log("game was draw");
     msg.innerText = "Game was draw";
      msg.style.backgroundColor = "#081b31";
     
}
 else{
    let userwin = true;
    if(userch=="rock"){
        userwin = compch==="paper"? false: true;
    }
    else if(userch==="paper"){
        userwin =  compch ==="scissor"?false:true;
    }
    else{
       userwin = compch==="rock"? false:true;
    }
   showwinner(userwin);
 }
 }
choices.forEach((ch)=>{
    ch.addEventListener("click",()=>{
        const userch = ch.getAttribute("id");
      playgame(userch);
    });
});