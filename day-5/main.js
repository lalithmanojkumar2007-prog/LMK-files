const expenses = []

const addExpense = (event) => {
    event.preventdefault()

    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("Category").value;
    const date = document.getElementById("data").value;

    console.log(title, amount, category, date); 

    const newExpense = {
        id: Date.now().toString(),
        title,
        amount,
        category,
        date
    }

    expenses.push(newExpense);

    renderExpenses();
}
    const renderExpenses = () => {
        const expenseList = document.getElementById("expenseList");

        expenses.forEach((Item, idx) => {
            console.log(Item);

            let rowData = `
              <tr> 
                <td>${Item.title}</td>
                <td>${Item.amount}</td>
                <td>${Item.category}</td>
                <td>${Item.date}</td>
                <td>
                 <button onclick="updateExpense</button>
                    <button>Delete</button>
                </td>
              </tr>
            `;
            console.log(rowData);
            expenseList.innerHTML += rowData;


        }

        updatetotalvalue()

    }

    const updatetotalvalue = () => {
        let total = expenses.reduce((sum,curr) => sum+curr)
    }

