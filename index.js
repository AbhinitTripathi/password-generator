const LETTERS = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O",
  "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
  "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o",
  "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
];

const NUMBERS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const SYMBOLS = [
  "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+",
  "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/",
];

const passwordOne = document.getElementById("password_one");
const passwordTwo = document.getElementById("password_two");
const generateBtn = document.getElementById("generate_btn");
const toast = document.getElementById("toast");
const lengthInput = document.getElementById("length_input");
const numbersToggle = document.getElementById("numbers_toggle");
const symbolsToggle = document.getElementById("symbols_toggle");

const MIN_LENGTH = 1;
const MAX_LENGTH = 100;

let toastTimeout;

function getCharacterPool() {
  let pool = [...LETTERS];

  if (numbersToggle.checked) {
    pool = pool.concat(NUMBERS);
  }

  if (symbolsToggle.checked) {
    pool = pool.concat(SYMBOLS);
  }

  return pool;
}

function getPasswordLength() {
  let length = Number(lengthInput.value);

  if (!Number.isFinite(length)) {
    length = 15;
  }

  length = Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, Math.floor(length)));
  lengthInput.value = length;
  return length;
}

function generatePassword() {
  const length = getPasswordLength();
  const characters = getCharacterPool();
  let password = "";
  const values = new Uint32Array(length);
  crypto.getRandomValues(values);

  for (let i = 0; i < length; i++) {
    password += characters[values[i] % characters.length];
  }

  return password;
}

function renderPasswords() {
  passwordOne.textContent = generatePassword();
  passwordTwo.textContent = generatePassword();
}

function showToast() {
  clearTimeout(toastTimeout);
  toast.classList.add("is_visible");
  toastTimeout = setTimeout(() => {
    toast.classList.remove("is_visible");
  }, 1800);
}

async function copyPassword(slot) {
  const text = slot.textContent;
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    slot.classList.add("copied");
    showToast();
    setTimeout(() => slot.classList.remove("copied"), 600);
  } catch {
    // Clipboard may be unavailable in some contexts
  }
}

generateBtn.addEventListener("click", renderPasswords);
passwordOne.addEventListener("click", () => copyPassword(passwordOne));
passwordTwo.addEventListener("click", () => copyPassword(passwordTwo));
