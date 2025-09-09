const input = document.querySelector("input");
const button = document.querySelector("button")
const heading = document.querySelector("h1");

button.addEventListener("click",()=>{
    const value = input.value.trim();
    if(value){
        heading.textContent = value;
        input.value = "";
    }
})

