import { CustomError } from "../types/CustomError";
import { HoldingPageResponse } from "../types/Holding";
import { isErrorDTO } from "../utils/isErrorDTO";

export const handleLoadHoldings = async (page: number) => {
	const res = await fetch(`/api/holdings?page=${page}`, {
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
