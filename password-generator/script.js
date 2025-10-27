function passwordGenerator(){
    const length = document.getElementById("toPasswordLength").value;
    const lowerCaseChar = document.getElementById("toLowerCaseChar");
    const upperCaseChar = document.getElementById("toUpperCaseChar");
    const numberInclude = document.getElementById("toNumber");
    const symbolsInclude = document.getElementById("toSymbol");
    const passOutput = document.getElementById("passOutput");

    const charLowerCase = "abcdefghijklmnopqrstuvwxyz";
    const charUpperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const charNumbers = "1234567890";
    const charSymbols = "~!@#$%^&*()_+.,";

    let addChars = "";
    let password = "";

    addChars += lowerCaseChar.checked ? charLowerCase : "";
    addChars += upperCaseChar.checked ? charUpperCase : "";
    addChars += numberInclude.checked ? charNumbers : "";
    addChars += symbolsInclude.checked ? charSymbols : "";
    

    if(length <=0 ){
        return(`Password must be at least 1`);
    }
    if(addChars.length === 0){
        return(`Select at least one set of character`);
    }
    
    for (let index = 0; index < length; index++) {
        const randomChar = Math.floor(Math.random() * addChars.length);
        password += addChars[randomChar];
    }

    passOutput.textContent = password;
}