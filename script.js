const passBox = document.querySelector(".passBox");
const rangeInput = document.querySelector(".rangeInput");
const passLength = document.querySelector("#passLength");
const genBtn = document.querySelector(".genBtn");

const lowercase = document.querySelector("#lowercase");
const uppercase = document.querySelector("#uppercase");
const numbers = document.querySelector("#numbers");
const symbols = document.querySelector("#symbols");

const copyIcon = document.getElementById("copyIcon");

const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "@#$%&*?!";

passLength.innerText = rangeInput.value;

rangeInput.addEventListener("input", () => {
    passLength.innerText = rangeInput.value;
});

genBtn.addEventListener("click", () => {

    let allChars = "";

    if(lowercase.checked){
        allChars += lowerChars;
    }

    if(uppercase.checked){
        allChars += upperChars;
    }

    if(numbers.checked){
        allChars += numberChars;
    }

    if(symbols.checked){
        allChars += symbolChars;
    }

    if(allChars === ""){
        alert("Please select at least one option!");
        return;
    }

    let password = "";

    for(let i = 0; i < rangeInput.value; i++){

        let randomIndex = Math.floor(Math.random() * allChars.length);

        password += allChars[randomIndex];
    }

    passBox.value = password;
});

