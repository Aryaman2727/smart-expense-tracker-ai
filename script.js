let expenses = [];

function addExpense(){

let desc = document.getElementById("desc").value;
let amount = document.getElementById("amount").value;
let category = document.getElementById("category").value;

let expense = {
desc: desc,
amount: Number(amount),
category: category
};

expenses.push(expense);

displayExpenses();
generateInsights();

}

function displayExpenses(){

let list = document.getElementById("expenseList");
list.innerHTML = "";

expenses.forEach(function(e){

let li = document.createElement("li");

li.innerText = e.desc + " ₹" + e.amount + " (" + e.category + ")";

list.appendChild(li);

});

}

function generateInsights(){

let total = 0;

expenses.forEach(function(e){
total += e.amount;
});

document.getElementById("insights").innerText =
"Total spending ₹" + total;

}