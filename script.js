//task 1
const regExp = /^[0-9]+$/;

const containsOnlyDigits = (str) => {
  //   if (regExp.test(str)) {
  //     return true;
  //   } else return false;

  return regExp.test(str);
};

console.log(containsOnlyDigits("12345"));
console.log(containsOnlyDigits("12a45"));
console.log(containsOnlyDigits("1"));
console.log(containsOnlyDigits(1));
console.log(containsOnlyDigits("dsadsasdas"));
console.log(containsOnlyDigits("+/13-*"));

//task 2

function timer() {
  console.log("Прошла секунда");
}
const idInterval = setInterval(timer, 1000);

//TASK 3
const count = () => {
  let i = 1;

  const interval = setInterval(() => {
    console.log(i);
    i++;
    if (i === 11) clearInterval(interval);
  }, 1000);
};

count();

// task 4

const block = document.querySelector(".block");

block.onclick = () => {
  block.classList.toggle("green");
};

//task 5

const request = new XMLHttpRequest();
request.open("GET", "data.json");
request.send();

request.onload = () => {
  const data = JSON.parse(request.response);

  Object.keys(data).forEach((key) => {
    console.log(`${key}: ${data[key]}`);
  });
};
