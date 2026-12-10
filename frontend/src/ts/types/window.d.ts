import { TransactionLoadState } from "./Transaction";

declare global {
	interface Window {
		transactionLoadState:TransactionLoadState
	}
}
