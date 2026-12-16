export interface HistoricalTransaction {
	companyName: string;
	symbol: string;
	shares: number;
	price: number;
	transactionType: TransactionType;
	createdAt: string;
}

export interface TransactionLoadState {
	page: TransactionPageResponse;
	isLoading: boolean;
	hasLoadError: boolean;
}

export interface TransactionPageResponse {
	transactions: HistoricalTransaction[];
	nextCursor: number | null;
	hasNext: boolean;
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
