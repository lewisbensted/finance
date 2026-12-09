import type {
	HistoricalTransaction,
	Transaction,
	TransactionLoadState,
} from "../types/Transaction";
import { handleLoadTransactions } from "./handleLoadTransactions";

const loadTransactionsButton = document.querySelector<HTMLButtonElement>(
	"#load-transactions-button",
)!;
const loadTransactionsSpinner = document.querySelector<HTMLElement>("#load-transactions-spinner")!;

const transactionLoadState: TransactionLoadState = {
	transactions: [...window.initialTransactions],
	currentPage: window.currentPage,
	hasNext: window.hasNext,
	isLoading: false,
};

loadTransactionsButton.addEventListener("click", async (e) => {
	e.preventDefault();
	if (transactionLoadState.isLoading || !transactionLoadState.hasNext) return;

	transactionLoadState.isLoading = true;
	loadTransactionsSpinner.style.setProperty("display", "flex", "important");
	loadTransactionsButton.style.display = "none";

	try {
		await handleLoadTransactions(
			transactionLoadState.transactions,
			transactionLoadState.currentPage + 1,
		);
	} catch (error) {
	} finally {
		transactionLoadState.isLoading = false;
		loadTransactionsSpinner.style.setProperty("display", "none", "important");
		loadTransactionsButton.style.display = "";
	}
});
