import { PortfolioLoadState } from "./Holding";
import { TransactionLoadState } from "./Transaction";

declare global {
	interface Window {
		transactionLoadState: TransactionLoadState;
		portfolioLoadState: PortfolioLoadState;
	}
}
