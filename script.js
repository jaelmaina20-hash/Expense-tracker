'use strict'
const addExpenseForm = document.getElementById('expense-form');
const expenseDescInput = document.getElementById('expense-desc');
const amountInput = document.getElementById('amount');
const categorySelect = document.getElementById('category');
const resetAllBtn = document.getElementById('reset-btn');
const totalAmountSpan = document.getElementById('total-amount');
const expenseCountSpan = document.getElementById('expense-count');
const avgExpenseSpan = document.getElementById('avg-expense');
const largestExpenseSpan = document.getElementById('largest-expense');
const quickAddButtons = document.querySelectorAll('.bg-gray-50.rounded-lg');

let allExpenses = JSON.parse(localStorage.getItem('expenseItems')) || [];

document.addEventListener('DOMContentLoaded', expenseTracker);

function expenseTracker() {
    showExpenseList();
    updateExpenseStats();
    
    // Event listeners
    addExpenseForm.addEventListener('submit', addExpense);
    resetAllBtn.addEventListener('click', handleResetAll);
    
        quickAddButtons.forEach(button => {
        button.addEventListener('click', function() {
            const desc = this.getAttribute('data-desc');
            const amount = this.getAttribute('data-amount');
            const category = this.getAttribute('data-category');
            
            expenseDescInput.value = desc;
            amountInput.value = amount;
            categorySelect.value = category;
        });
    });
}

function addExpense(e) {
    e.preventDefault();
    
    const desc = expenseDescInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;
    
    if (!desc) {
        alert('Enter expense description');
        return;
    }
    
    if (isNaN(amount) || amount <= 0) {
        alert('Enter valid amount');
        return;
    }
    
    const newExpense = {
        id: Date.now(),
        description: desc,
        amount: amount,
        category: category,
        date: new Date().toLocaleDateString()
    };
    
    allExpenses.push(newExpense);
    saveToStorage();
    showExpenseList();
    updateExpenseStats();
    addExpenseForm.reset();
    alert(`Ksh${amount} expense added successfully`);
}


function removeOneExpense(expenseId) {
    allExpenses = allExpenses.filter(item => item.id !== expenseId);
    saveToStorage();
    showExpenseList();
    updateExpenseStats();
    alert('Expense removed!');
}


