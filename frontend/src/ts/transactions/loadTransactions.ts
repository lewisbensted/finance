import { displayToast } from "../toast";
import type { TransactionLoadState } from "../types/Transaction";
import { appendTransactions } from "./appendTransactions";
import { handleLoadTransactions } from "./handleLoadTransactions";

const loadTransactionsSpinner = document.querySelector<HTMLElement>("#load-transactions-spinner")!;
const transactionLoadState: TransactionLoadState = { ...window.transactionLoadState };

const tableBody = document.querySelector<HTMLTableSectionElement>(".table-container tbody");
const sentinel = document.querySelector("#scroll-sentinel")!;

const loadNextPage = async () => {
	if (transactionLoadState.isLoading || !transactionLoadState.hasNext) return;

	transactionLoadState.isLoading = true;
	loadTransactionsSpinner.style.setProperty("display", "flex", "important");
	sentinel.classList.add("loading");

	try {
		const nextPage = transactionLoadState.currentPage + 1;
		const { content, last } = await handleLoadTransactions(nextPage);
		transactionLoadState.hasNext = !last;
		transactionLoadState.transactions.push(...content);
		transactionLoadState.currentPage = nextPage;
		appendTransactions(content);
	} catch (error) {
		displayToast("Something went wrong", [], ["failed to load transactions"]);
		console.error(error);
	} finally {
		transactionLoadState.isLoading = false;
		sentinel.classList.remove("loading");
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
		root: tableBody,
		threshold: 0,
	},
);

if (tableBody && sentinel) {
	observer.observe(sentinel);
}
