import { setBalanceState } from "../balance/balance.js";
import { updateBalanceUI } from "../balance/updateBalanceUI.js";
import { displayMessages } from "../modal.js";
import { displayToast } from "../toast.js";
import { setTransactionInProgress, transactionInProgress } from "../transactionInProgress.js";
import { CustomError } from "../types/CustomError.js";
import { applyDomUpdates, domUpdates } from "../utils/domUpdates.js";
import { fundAccount } from "./fundAccount.js";
import { depositBtn, fundInput, fundSpinner, withdrawBtn } from "./funding.js";

export const fundMessage = document.querySelector<HTMLElement>(".fund-message")!;

const depositForm = document.getElementById("deposit-form")!;
depositForm.addEventListener("submit", async (e) => {
	e.preventDefault();
	if (transactionInProgress) return;
	setTransactionInProgress(true);

	const amount = Number(fundInput!.value);
	console.log(amount)

	fundMessage.textContent = "";
	if (!Number.isFinite(amount) || !fundInput!.checkValidity()) {
		fundMessage.textContent = "Invalid input - must be a valid positive denomination";
		setTransactionInProgress(false);
		return;
	}

	fundSpinner.style.setProperty("display", "flex", "important");
	depositBtn.style.display = withdrawBtn.style.display = "none";

	try {
		const user = await fundAccount(amount, "DEPOSIT");
		setBalanceState({ balance: user.balance, isStale: false });
		updateBalanceUI();
		displayToast("Deposit Result", [`Deposit of $${amount} successful`], []);
	} catch (error) {
		console.error(error);
		displayMessages(
			error instanceof CustomError && error.code !== "INTERNAL_ERROR"
				? [error.message]
				: ["An unexpected error occured - please try again"],
		);
	} finally {
		applyDomUpdates(domUpdates);

		fundSpinner.style.setProperty("display", "none", "important");
		depositBtn.style.display = "";

		setTransactionInProgress(false);
	}
});
