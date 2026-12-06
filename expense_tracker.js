let budgetInput= document.getElementById("budget");
let expenseName= document.getElementById("ename");
let expenseAmountInput= document.getElementById("eamount");
let addBtn= document.getElementById("add");
let totalAmount= document.getElementById("total");
let remainingAmount= document.getElementById("remaining");
let list= document.getElementById("list");
let message= document.getElementById("msg");
let budgetAmount=0;
let expenseAmount=0;
let expenses=[];
let totalExpenses=0;
let remainingBalance=0;
addBtn.addEventListener("click",function(){
 budgetAmount=Number(budgetInput.value);

expenseAmount =Number(expenseAmountInput.value);
expenses.push(expenseAmount)
totalExpenses=expenses.reduce(function(total,amount){
    return total+amount;
});
totalAmount.innerText="total Expense="+ totalExpenses;
remainingBalance=budgetAmount-totalExpenses;
remainingAmount.innerText="remaining balance="+remainingBalance;
const li= document.createElement("li");
li.innerText=expenseName.value+"=Rs"+expenseAmount; 
list.appendChild(li);
if(totalExpenses>=budgetAmount){
    message.innerText="No More Balance";
    remainingBalance=0;
}
else{message.innerText="";}

});
