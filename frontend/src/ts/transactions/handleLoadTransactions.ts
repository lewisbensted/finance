import { CustomError } from "../types/CustomError";
import { HistoricalTransaction, TransactionPageResponse } from "../types/Transaction";
import { isErrorDTO } from "../utils/isErrorDTO";

export const handleLoadTransactions = async (
	transactions: HistoricalTransaction[],
	page: number,
) => {
	const res = await fetch(`/api/transactions?page=${page}`, {
		headers: {
			"Content-Type": "application/json",
		},
	});
	const body: unknown = await res.json().catch(() => {
		throw new Error("Invalid response from server");
	});

	if (!res.ok) {
		if (!isErrorDTO(body)) throw new Error(`Request failed ${res.status}`);
		throw new CustomError(body.message, res.status, body.code);
	}
	assertPageResponse(body);

	return body;
};

function assertPageResponse(page: unknown): asserts page is TransactionPageResponse {
	if (
		typeof page !== "object" ||
		page === null ||
		!("content" in page) ||
		typeof page.content !== "object" ||
		!("number" in page) ||
		typeof page.number !== "number" ||
		!("last" in page) ||
		typeof page.last !== "boolean"
	) {
		throw new Error("Invalid response from server");
	}
}
