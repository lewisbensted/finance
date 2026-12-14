import { CustomError } from "../types/CustomError";
import { TransactionPageResponse } from "../types/Transaction";
import { isErrorDTO } from "../utils/isErrorDTO";

export const handleLoadTransactions = async (cursorId: number | null) => {
	const url = cursorId !== null ? `/api/transactions?cursorId=${cursorId}` : "/api/transactions";

	const res = await fetch(url, {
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
		!("transactions" in page) ||
		!Array.isArray(page.transactions) ||
		!("nextCursor" in page) ||
		(page.nextCursor !== null && typeof page.nextCursor !== "number") ||
		!("hasNext" in page) ||
		typeof page.hasNext !== "boolean"
	) {
		throw new Error("Invalid response from server");
	}
}
