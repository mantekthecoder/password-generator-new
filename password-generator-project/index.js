let password1El = document.getElementById("password-1")
let password2El = document.getElementById("password-2")
let inputEl = document.getElementById("password-length")
let copyConfirm1El = document.getElementById("copy-confirm-1")
let copyConfirm2El = document.getElementById("copy-confirm-2")

function generatePasswords() {
    password1El.textContent = ""
    password2El.textContent = ""
    copyConfirm1El.textContent = ""
    copyConfirm2El.textContent = ""
    
    let characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
    
    let numbersBtnEl = document.getElementById("numbers-btn")
    let symbolsBtnEl = document.getElementById("symbols-btn")
    
    if (numbersBtnEl.checked) {
        characters.push("0", "1", "2", "3", "4", "5", "6", "7", "8", "9")
    }
    
    if (symbolsBtnEl.checked) {
        characters.push("~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/")
    }
    
    if (inputEl.value >= 8 && inputEl.value <= 36) {
        for (let i = 0; i < inputEl.value; i++) {
            let randomIndex1 = Math.floor(Math.random() * characters.length)
            let randomIndex2 = Math.floor(Math.random() * characters.length)
            password1El.textContent += characters[randomIndex1] 
            password2El.textContent += characters[randomIndex2]             
        }
    }
}
copyBtnEl = document.getElementById("copy-btn-1")
copyBtnEl.addEventListener("click", function() {
    navigator.clipboard.writeText(password1El.textContent)
    copyConfirmEl = document.getElementById("copy-confirm-1")
    copyConfirmEl.textContent = "Copied to clipboard!"
})
copyBtnEl = document.getElementById("copy-btn-2")
copyBtnEl.addEventListener("click", function() {
    navigator.clipboard.writeText(password2El.textContent)
    copyConfirmEl = document.getElementById("copy-confirm-2")
    copyConfirmEl.textContent = "Copied to clipboard!"
})

// Removed the duplicate if statement for symbolsBtnEl.checked