import { setTransactionInProgress, transactionInProgress } from "../transactionInProgress.js";
import { depositBtn, fundInput, fundSpinner, withdrawBtn } from "./funding.js";

const depositForm = document.querySelector<HTMLElement>(".deposit-form")!;
depositForm.addEventListener("submit", async (e) => {
	e.preventDefault();
	if (transactionInProgress) return;
	setTransactionInProgress(true);

	const amount = Number(fundInput!.value);

	if (amount < 0.01 || !Number.isFinite(amount) || !fundInput!.checkValidity()) {
		console.log("Invalid input - must be a positive number greater than or equal to 0.01.");
		setTransactionInProgress(false);
		return;
	}

	fundSpinner.style.setProperty("display", "flex", "important");
	depositBtn.style.display = withdrawBtn.style.display = "none";
	setTransactionInProgress(false);
});
