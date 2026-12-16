import { currentHoldingsMap } from "../holding/holdingOperations";
import { handleFetchPrices } from "../prices/handleFetchPrices";
import { displayToast } from "../toast";
import { PortfolioLoadState } from "../types/Holding";
import { applyDomUpdates, domUpdates } from "../utils/domUpdates";
import { sumInputs } from "../utils/sumInputs";
import { updateTableUI } from "../utils/updateTableUI";
import { appendHoldings } from "./appendHoldings";
import { handleLoadHoldings } from "./handleLoadHoldings";

const loadHoldingsSpinner = document.querySelector<HTMLElement>("#load-holdings-spinner")!;
const portfolioLoadState: PortfolioLoadState = { ...window.portfolioLoadState };

const tableBody = document.querySelector<HTMLTableSectionElement>(".table-container tbody");
const sentinel = document.querySelector("#scroll-sentinel")!;

const retryButton = document.querySelector<HTMLButtonElement>("#load-holdings")!;
retryButton.addEventListener("click", () => {
	portfolioLoadState.hasLoadError = false;
	void loadNextPage();
});

const loadNextPage = async () => {
	if (
		portfolioLoadState.isLoading ||
		!portfolioLoadState.page.hasNext ||
		portfolioLoadState.hasLoadError
	)
		return;

	portfolioLoadState.isLoading = true;
	loadHoldingsSpinner.style.setProperty("display", "flex", "important");

	sentinel.classList.add("loading");
	sentinel.classList.remove("error");

	try {
		const cursorId = portfolioLoadState.page.nextCursor;
		const { holdings, hasNext, nextCursor } = await handleLoadHoldings(cursorId);
		portfolioLoadState.page.hasNext = hasNext;
		portfolioLoadState.page.holdings.push(...holdings);
		portfolioLoadState.page.nextCursor = nextCursor;
		portfolioLoadState.hasLoadError = false;
		appendHoldings(holdings);
		void handleFetchPrices(
			false,
			holdings.map((holding) => holding.symbol),
		).then(() => {
			const currentHoldings = [...currentHoldingsMap.values()];
			const buySum = sumInputs(currentHoldings);

			updateTableUI(currentHoldings, false, buySum);
			applyDomUpdates(domUpdates);
		});
	} catch (error) {
		displayToast("Something went wrong", [], ["Failed to load transactions"]);
		portfolioLoadState.hasLoadError = true;
		sentinel.classList.add("error");
		console.error(error);
	} finally {
		portfolioLoadState.isLoading = false;
		sentinel.classList.remove("loading");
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

if (tableBody) observer.observe(sentinel);
