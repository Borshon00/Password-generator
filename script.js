let lengthInput = document.getElementById('length');
let includeUppercase = document.getElementById('include-uppercase');
let includeLowercase = document.getElementById('include-lowercase');
let includeNumbers = document.getElementById('include-numbers');
let includeSymbols = document.getElementById('include-symbols');
let generateBtn = document.getElementById('generate-btn');
let passwordOutput = document.getElementById('password-output');
let copyBtn = document.getElementById('copy-btn');

generateBtn.addEventListener('click', generatePassword);

function generatePassword() {
    let length = parseInt(lengthInput.value);
    let charset = '';
    if (includeUppercase.checked) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLowercase.checked) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers.checked) charset += '0123456789';
    if (includeSymbols.checked) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if (charset === '') {
        alert('Please select at least one character type!');
        return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }

    passwordOutput.value = password;
}

