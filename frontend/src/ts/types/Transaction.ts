export interface HistoricalTransaction {
	companyName: string;
	symbol: string;
	shares: number;
	price: number;
	transactionType: TransactionType;
	createdAt: string
}

export interface TransactionLoadState {
	transactions: HistoricalTransaction[];
	currentPage: number;
	hasNext: boolean;
	isLoading: boolean;
	hasLoadError: boolean
}

export interface TransactionPageResponse {
	content: HistoricalTransaction[];
	number: number;
	last: boolean;
}

export interface Transaction {
	symbol: string;
	quantity: number;
}

export interface TransactionResponse {
	transactions: Record<string, number>;
	balance: number;
}

export type OperationType = "BUY" | "SELL" | "FETCH" | "DEPOSIT" | "WITHDRAW";
export type TransactionType = "BUY" | "SELL";
export type FundType = "DEPOSIT" | "WITHDRAW";
export type Page = "SEARCH" | "PORTFOLIO";
