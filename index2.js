let toggle=document.querySelector("#modeToggle");

let body=document.querySelector("body");

toggle.addEventListener("change",()=>{

    if(toggle.checked){
        body.style.backgroundColor="black";
          body.style.color="white"
    }
    else{

         body.style.backgroundColor="white";
          body.style.color="black";
    }
})
