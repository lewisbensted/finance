import { CustomError } from "../types/CustomError";
import { HoldingPageResponse } from "../types/Holding";
import { isErrorDTO } from "../utils/isErrorDTO";

export const handleLoadHoldings = async (cursorId: string | null) => {
	const url = cursorId !== null ? `/api/holdings?cursorId=${cursorId}` : "/api/holdings";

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

function assertPageResponse(page: unknown): asserts page is HoldingPageResponse {
	if (
		typeof page !== "object" ||
		page === null ||
		!("holdings" in page) ||
		!Array.isArray(page.holdings) ||
		!("nextCursor" in page) ||
		(page.nextCursor !== null && typeof page.nextCursor !== "string") ||
		!("hasNext" in page) ||
		typeof page.hasNext !== "boolean"
	) {
		throw new Error("Invalid response from server");
	}
}
