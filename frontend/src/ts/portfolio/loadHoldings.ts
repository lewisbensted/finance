import { displayToast } from "../toast";
import { PortfolioLoadState } from "../types/Holding";
import { appendHoldings } from "./appendHoldings";
import { handleLoadHoldings } from "./handleLoadHoldings";

const loadHoldingsSpinner = document.querySelector<HTMLElement>("#load-holdings-spinner")!;
const portfolioLoadState: PortfolioLoadState = { ...window.portfolioLoadState };

const tableBody = document.querySelector<HTMLTableSectionElement>(".table-container tbody");
const sentinel = document.querySelector("#scroll-sentinel");

const loadNextPage = async () => {
	if (portfolioLoadState.isLoading || !portfolioLoadState.hasNext) return;

	portfolioLoadState.isLoading = true;
	loadHoldingsSpinner.style.setProperty("display", "flex", "important");
	if (sentinel) sentinel.classList.add("loading");

	try {
		const nextPage = portfolioLoadState.currentPage + 1;
		const { content, last } = await handleLoadHoldings(nextPage);
		portfolioLoadState.hasNext = !last;
		portfolioLoadState.holdings.push(...content);
		portfolioLoadState.currentPage = nextPage;
		appendHoldings(content);
	} catch (error) {
		displayToast("Something went wrong", [], ["failed to load transactions"]);
		console.error(error);
	} finally {
		portfolioLoadState.isLoading = false;
		if (sentinel) sentinel.classList.remove("loading");
		loadHoldingsSpinner.style.setProperty("display", "none", "important");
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
