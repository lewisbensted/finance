import { HistoricalTransaction, Transaction } from "../types/Transaction";

const loadTransactionsButton = document.querySelector<HTMLButtonElement>("#load-transactions-button")!;
const loadTransactionsSpinner = document.querySelector<HTMLButtonElement>("#load-transactions-spinner")!;


const transactions: HistoricalTransaction[] = [];
let currentPage = 0;
let hasNext = false;

loadTransactionsButton.addEventListener("click", async (e) => {
    e.preventDefault();
    console.log(window.initialTransactions);
});
