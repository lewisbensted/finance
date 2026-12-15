import { HistoricalTransaction } from "../types/Transaction";

export const appendTransactions = (transactions: HistoricalTransaction[]) => {
	const tbody = document.querySelector<HTMLTableSectionElement>(".table-container tbody");
	if (!tbody) return;
	const sentinel = tbody.querySelector("#scroll-sentinel");

	transactions.forEach((transaction) => {
		const row = document.createElement("tr");

		const values = [
			transaction.companyName,
			transaction.symbol,
			transaction.shares,
			(transaction.shares * transaction.price).toFixed(2),
			transaction.transactionType,
			transaction.createdAt,
		];

		values.forEach((value) => {
			const cell = document.createElement("td");
			cell.textContent = String(value);
			row.appendChild(cell);
		});

		tbody.insertBefore(row, sentinel);
	});
};
