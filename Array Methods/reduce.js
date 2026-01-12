function totalExpense(expenses) {
    return expenses.reduce((total, current) => total + current, 0);
}

const expenses = [120, 250, 80, 300];
console.log(totalExpense(expenses));
