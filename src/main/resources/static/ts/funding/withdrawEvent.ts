import { setTransactionInProgress, transactionInProgress } from "../transactionInProgress.js";

const withdrawForm = document.querySelector<HTMLElement>(".withdraw-form")!;
withdrawForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (transactionInProgress) return;
    setTransactionInProgress(true);
});
