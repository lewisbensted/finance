import type { TransactionLoadState } from "../types/Transaction";
import { appendTransactions } from "./appendTransactions";
import { handleLoadTransactions } from "./handleLoadTransactions";

const loadTransactionsButton = document.querySelector<HTMLButtonElement>(
	"#load-transactions-button",
)!;
const loadTransactionsSpinner = document.querySelector<HTMLElement>("#load-transactions-spinner")!;

const transactionLoadState: TransactionLoadState = { ...window.transactionLoadState };

const tableContainer = document.querySelector(".table-container");
const sentinel = document.querySelector("#scroll-sentinel");

const loadNextPage = async () => {
	if (transactionLoadState.isLoading || !transactionLoadState.hasNext) return;

	transactionLoadState.isLoading = true;
	loadTransactionsSpinner.style.setProperty("display", "flex", "important");

	try {
		const nextPage = transactionLoadState.currentPage + 1;
		const { content, last } = await handleLoadTransactions(nextPage);
		transactionLoadState.hasNext = !last;
		transactionLoadState.transactions.push(...content);
		transactionLoadState.currentPage = nextPage;
		appendTransactions(content);
	} catch (error) {
		console.error(error);
	} finally {
		transactionLoadState.isLoading = false;
		loadTransactionsSpinner.style.setProperty("display", "none", "important");
	}
};

const observer = new IntersectionObserver(
	(entries) => {
		if (entries[0].isIntersecting) {
			void loadNextPage();
		}
	},
	{
		root: tableContainer,
		threshold: 0,
	}
);

if (sentinel) {
	observer.observe(sentinel);
}
