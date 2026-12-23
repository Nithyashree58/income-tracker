
let transactions = [];

const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const transactionList = document.getElementById("transaction-list");

const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");
const balance = document.getElementById("balance");

// Add transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid transaction details!");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    updateDisplay();

    form.reset();
});

// Update dashboard
function updateDisplay() {

    let income = 0;
    let expense = 0;

    transactionList.innerHTML = "";

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent = transaction.description;

        const amount = document.createElement("span");
        amount.textContent =
            (transaction.type === "income" ? "+ ₹" : "- ₹") +
            transaction.amount.toFixed(2);

        amount.className = transaction.type === "income"
            ? "income-text"
            : "expense-text";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        li.appendChild(details);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);

    });

    totalIncome.textContent = "₹" + income.toFixed(2);
    totalExpense.textContent = "₹" + expense.toFixed(2);
    balance.textContent = "₹" + (income - expense).toFixed(2);
}

// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    updateDisplay();
}
