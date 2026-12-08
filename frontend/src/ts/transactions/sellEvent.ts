import { currentHoldingsMap } from "../holding/holdingOperations.js";
import { setTransactionInProgress, transactionInProgress } from "../transactionInProgress.js";
import { collectInputs } from "../utils/collectInputs.js";
import { displayToast } from "../toast.js";
import { applyDomUpdates, domUpdates } from "../utils/domUpdates.js";
import { updateTableUI } from "../utils/updateTableUI.js";
import { updateTradeTotals } from "../utils/updateTradeTotals.js";
import { handleTransaction } from "./handleTransaction.js";
import { displayMessages } from "../modal.js";
import { CustomError } from "../types/CustomError.js";
import { portfolioMessage } from "./buyEvent.js";

const sellSpinner = document.querySelector<HTMLElement>("#sell-spinner")!;
const sellButton = document.querySelector<HTMLElement>(".sell-button")!;

const sellForm = document.getElementById("sell-form")!;
sellForm.addEventListener("submit", async (e) => {
	e.preventDefault();
	if (transactionInProgress) return;
	setTransactionInProgress(true);

	const holdings = [...currentHoldingsMap.values()];

	portfolioMessage.textContent = "";

	const { invalidInput, transactionRequests } = collectInputs(holdings, "SELL");

	if (invalidInput) {
		portfolioMessage.textContent = "Invalid input - must be positive integers.";
		setTransactionInProgress(false);
		return;
	}
	if (!Object.keys(transactionRequests).length) {
		portfolioMessage.textContent = "No shares selected to trade.";
		setTransactionInProgress(false);
		return;
	}

	sellSpinner.style.setProperty("display", "flex", "important");
	sellButton.style.display = "none";

	try {
		const { successful, failed } = await handleTransaction(transactionRequests, "SELL");
		updateTableUI(holdings, true);
		displayToast(
			"Sale Results",
			[...successful].map(([symbol, quantity]) => `${quantity} of ${symbol}`),
			Object.entries(failed).map(([symbol, error]) => `${symbol}: ${error.message}`),
		);
	} catch (error) {
		console.error(error);
		displayMessages(
			error instanceof CustomError && error.code !== "INTERNAL_ERROR"
				? [error.message]
				: ["An unexpected error occured - please try again"],
		);
		updateTableUI(holdings, false);
	} finally {
		applyDomUpdates(domUpdates);

		sellSpinner.style.setProperty("display", "none", "important");
		sellButton.style.display = "";

		setTransactionInProgress(false);
	}
});

document.querySelectorAll<HTMLInputElement>(".sell-input").forEach((input) => {
	input.addEventListener("input", updateTradeTotals);
});
