let budgetValue = 0;
let totalExpensesValue = 0;
let balancceColor = "green";

let expenseEntries = [
  ["groceries", 33],
  ["restaurants", 50],
  ["transport", 12],
  ["home", 70],
  ["subscriptions", 14],
  ["groceries", 28],
  ["subscriptions", 12],
];

for (let expense of expenseEntries) {
  totalExpensesValue += expense[1];
}

function calculateAverageExpense() {
  if (totalExpensesValue === 0) {
    return 0;
  } else {
    return totalExpensesValue / expenseEntries.length;
  }
}

function calculateBalance() {
  return budgetValue - totalExpensesValue;
}

function updateBalanceColor() {
  if (calculateBalance() < 0) {
    balanceColor = "red";
  } else if (calculateBalance() < budgetValue * 0.25) {
    balanceColor = "orange";
  } else {
    balanceColor = "green";
  }
}

function calculateCategoryExpenses(categoryName) {
  let categoryExpense = 0;
  for (let expense of expenseEntries) {
    if (categoryName === expense[0]) {
      categoryExpense += expense[1];
    }
  }
  return categoryExpense;
}

function calculateLargestCategory() {
  let allCategories = [];
  let categoriesData = [];
  let maxValue = 0;
  let maxCategory = "";

  //extracting all categories
  for (let expense of expenseEntries) {
    allCategories.push(expense[0]);
  }

  //eliminating duplicates
  let uniqueCategories = [...new Set(allCategories)];

  //calculating expenses and creating array
  for (let category of uniqueCategories) {
    categoriesData.push([category, calculateCategoryExpenses(category)]);
  }

  maxValue = categoriesData[0][1];
  maxCategory = categoriesData[0][0];
  //determining max value
  for (let item of categoriesData) {
    if (item[1] > maxValue) {
      maxValue = item[1];
      maxCategory = item[0];
    }
  }

  return maxCategory;
}

function addExpenseEntry(newExpense) {
  expenseEntries.push(newExpense);

  totalExpensesValue += newExpense[1];
}
