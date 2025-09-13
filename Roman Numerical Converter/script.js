const input = document.querySelector('#number');
const convert = document.querySelector('#convert-btn');
const output = document.querySelector('#output');

const romanMap = [
  { value: 1000, numeral: "M" },
  { value: 900, numeral: "CM" },
  { value: 500, numeral: "D" },
  { value: 400, numeral: "CD" },
  { value: 100, numeral: "C" },
  { value: 90, numeral: "XC" },
  { value: 50, numeral: "L" },
  { value: 40, numeral: "XL" },
  { value: 10, numeral: "X" },
  { value: 9, numeral: "IX" },
  { value: 5, numeral: "V" },
  { value: 4, numeral: "IV" },
  { value: 1, numeral: "I" },
];

function toRoman(num) {
  let result = "";
  for (let i = 0; i < romanMap.length; i++) {
    while (num >= romanMap[i].value) {
      result += romanMap[i].numeral;
      num -= romanMap[i].value;
    }
  }
  return result;
}

convert.addEventListener('click', function () {

  if (input.value === "" || isNaN(input.value)) {
    output.innerHTML = "Please enter a valid number";
  } 
  else if (input.value > 3999) {
    output.innerHTML = "Please enter a number less than or equal to 3999";
  } 
  else if (input.value < 1) {
    output.innerHTML = "Please enter a number greater than or equal to 1";
  } 
  else {
    output.innerHTML = toRoman(input.value);
  }
});
