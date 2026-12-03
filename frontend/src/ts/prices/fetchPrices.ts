import { CustomError } from "./../types/CustomError.js";
import { Stock, StockResponse } from "../types/Stock.js";
import { isErrorDTO } from "../utils/isErrorDTO.js";
import { assertBatchResponse } from "../transactions/executeTransaction.js";

export const fetchPrices = async (symbols: string[]) => {
	const res = await fetch(`/api/prices?symbolsStr=${encodeURIComponent(symbols.join(","))}`);
	const body: unknown = await res.json().catch(() => {
		throw new Error("Invalid response from server");
	});

	if (!res.ok && isErrorDTO(body)) throw new CustomError(body.message, res.status, body.code);

	assertBatchResponse<StockResponse>(body);

	if (!res.ok && body.error?.code !== "OPERATION_FAILED")
		throw new Error(`Request failed ${res.status}`);

	if (!body.data && body.error?.code !== "OPERATION_FAILED")
		throw new Error("Invalid response from server");

	return {
		successful: new Map<string, Stock>(Object.entries(body.data?.stocks ?? {})),
		failed: body.error?.fields ?? {},
	};
};
