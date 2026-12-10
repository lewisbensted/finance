import { HistoricalTransaction } from "../types/Transaction";

export const appendTransactions = (transactions: HistoricalTransaction[]) => {
	const tbody = document.querySelector("tbody");
	if (!tbody) return;

	transactions.forEach((transaction) => {
		const row = document.createElement("tr");

		const values = [
			transaction.companyName,
			transaction.symbol,
			transaction.shares,
			(transaction.shares * transaction.price).toFixed(2),
			transaction.transactionType,
		];

		values.forEach((value) => {
			const cell = document.createElement("td");
			cell.textContent = String(value);
			row.appendChild(cell);
		});

		tbody.appendChild(row);
	});
};
