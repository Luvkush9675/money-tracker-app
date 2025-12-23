import React, { useState } from "react";
import "./App.css"

const ExpenseTracker = () => {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = (e) => {
    e.preventDefault();

    if (!title && !amount) {
      alert("Please fill in all fields.");
      return;
    }

    const newExpense = {
      id: Math.random().toString(), 
      title,
      amount: parseFloat(amount),
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };
  const clearExpenses = () => {
    setExpenses([]);
  };


  return (
    <div>
      <h1> Simple Expense Tracker </h1>
      
      <form onSubmit={addExpense}>
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit"> Add Expense </button>
      </form>
      <h2> Expenses: </h2>
      {expenses.length === 0 ? (
        <p> No expenses added yet. </p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id}>
              {expense.title}: ₹{expense.amount.toFixed(1)}
            </li>
          ))}
        </ul>
      )}
      {expenses.length > 0 && (
        <h3>
          Total : ₹
          {expenses.reduce((total, item) => total + item.amount, 0).toFixed(1)}
          
        </h3>
        
      )}
      <button onClick={clearExpenses}>Clear All</button>
    </div>
  );
};

export default ExpenseTracker;



