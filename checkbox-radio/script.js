const myCheckBox = document.getElementById("myCheckBox")
const btnJavaScript = document.getElementById("btnJavaScript")
const btnTypeScript = document.getElementById("btnTypeScript")
const btnReactJS = document.getElementById("btnReactJS")
const btnStart = document.getElementById("btnStart")
const subOutput = document.getElementById("subOutput")
const courseOutput = document.getElementById("courseOutput")

btnStart.onclick = function(){
    if(myCheckBox.checked){
        subOutput.textContent = `You are subscribed!`;
        if(btnJavaScript.checked){
            courseOutput.textContent = `You are learning Java Script!`;
        }
        else if(btnTypeScript.checked){
            courseOutput.textContent = `You are learning Type Script!`;
        }
        else if(btnReactJS.checked){
            courseOutput.textContent = `You are learning React JS!`;
        }
        else {
            courseOutput.textContent = `Please select course`;
        }
    }
    else {
        subOutput.textContent = `Please subscribe first!`;
        courseOutput.textContent = ``;
    }
}