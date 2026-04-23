/*
Data types
1- String 
2- Number
3- Boolean
4- Array
5- Object
6- function
7- undefined
8- null
*/

// use name in alert
document.getElementById("alertName").onclick = function () {
  alert("Well Come");
  // let statement = "Well Come";
  // document.getElementById("showStatement").innerHTML = statement;
  document.getElementById("showStatement").innerHTML = "Well Come";
  document.getElementById("showStatement").style.textAlign = "center";
  document.getElementById("showStatement").style.fontWeight = "bold";
  document.getElementById("showOutput").innerHTML = "";
};

// use number in alert
document.getElementById("alertNumber").onclick = function () {
  alert("0312-650");
  document.getElementById("showStatement").innerHTML = "0312-650";
  document.getElementById("showStatement").style.textAlign = "center";
  document.getElementById("showStatement").style.fontWeight = "bold";
  document.getElementById("showOutput").innerHTML = "";
};

// using variable
document.getElementById("variableName").onclick = function () {
  document.getElementById("showStatement").innerHTML = "";
  let output = "<ul><li>Faisalabad</li><li>Islamabad</li><li>Lahore</li></ul>";
  document.getElementById("showOutput").innerHTML = output;
  document.getElementById("showOutput").style.fontWeight = "bold";
  console.log(output);
};

// using camelCase
document.getElementById("camelCase").onclick = function () {
  document.getElementById("showStatement").innerHTML = "";
  let output =
    "<ul><li>user</li><li>userResponse</li><li>userResopseTime</li></ul>";
  document.getElementById("showOutput").innerHTML = output;
};

// calculate sum number
document.getElementById("sumNumber").onclick = function () {
  document.getElementById("showStatement").innerHTML = "";
  document.getElementById("showOutput").innerHTML = "";

  let num_1 = +prompt("Enter the number 1");
  let num_2 = +prompt("Enter the number 2");
  let sum = num_1 + num_2;

  console.log(sum);
  document.getElementById("showOutput").innerHTML = sum;
  document.getElementById("showOutput").style.textAlign = "center";
  document.getElementById("showOutput").style.fontWeight = "bold";
};

// calculate subract number
document.getElementById("subtractNumber").onclick = function () {
  document.getElementById("showStatement").innerHTML = "";
  document.getElementById("showOutput").innerHTML = "";

  let num_1 = +prompt("Enter the number 1");
  let num_2 = +prompt("Enter the number 2");
  let sum = num_1 - num_2;

  console.log(sum);
  document.getElementById("showOutput").innerHTML = sum;
  document.getElementById("showOutput").style.textAlign = "center";
  document.getElementById("showOutput").style.fontWeight = "bold";
};

// calculate multiply number
document.getElementById("multiplyNumber").onclick = function () {
  document.getElementById("showStatement").innerHTML = "";
  document.getElementById("showOutput").innerHTML = "";

  let num_1 = +prompt("Enter the number 1");
  let num_2 = +prompt("Enter the number 2");
  let sum = num_1 * num_2;

  console.log(sum);
  document.getElementById("showOutput").innerHTML = sum;
  document.getElementById("showOutput").style.textAlign = "center";
  document.getElementById("showOutput").style.fontWeight = "bold";
};

// calcualate divide number
document.getElementById("dividNumber").onclick = function () {
  let num_1 = +prompt("Enter the number 1");
  let num_2 = +prompt("Enter the number 2");
  let sum = num_1 / num_2;

  console.log(sum);
  document.getElementById("showOutput").innerHTML = sum;
  document.getElementById("showOutput").style.fontWeight = "bold";
};

// calculate the som Numbers
document.getElementById("calculateNumber").onclick = function () {
  document.getElementById("showStatement").innerHTML = "";
  document.getElementById("showOutput").innerHTML = "";

  let someCalculate = (36 / 6) * 3 + 2 ** 4 - (3 + 5);
  document.getElementById("showOutput").innerHTML = someCalculate;
  document.getElementById("showOutput").style.textAlign = "center";
  document.getElementById("showOutput").style.fontWeight = "bold";
};

//   make buttons j.s for empty the statements

clearStatmentButton.addEventListener("click", function () {
  document.getElementById("showStatement").innerHTML = "";
});

clearOutputButton.addEventListener("click", function () {
  document.getElementById("showOutput").innerHTML = "";
});
