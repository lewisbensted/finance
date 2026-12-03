import { CustomError } from "../types/CustomError.js";
import { FundType } from "../types/Transaction.js";
import { UserDTO } from "../types/User.js";
import { isErrorDTO } from "../utils/isErrorDTO.js";

export const fundAccount = async (amount: number, type: FundType) => {
	const res = await fetch(`/api/${type.toLowerCase()}`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ amount: amount }),
	});
	const body: unknown = await res.json().catch(() => {
		throw new Error("Invalid response from server");
	});

	if (!res.ok) {
		if (!isErrorDTO(body)) throw new Error(`Request failed ${res.status}`);
		throw new CustomError(body.message, res.status, body.code);
	}

	assertUserResponse(body);
	return body;
};

function assertUserResponse(user: unknown): asserts user is UserDTO {
	if (
		typeof user !== "object" ||
		user === null ||
		!("balance" in user) ||
		typeof user.balance !== "number"
	) {
		throw new Error("Invalid response from server");
	}
}
