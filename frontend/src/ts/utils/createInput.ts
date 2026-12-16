import { updateTradeTotals } from "./updateTradeTotals";

export const createInput = (className: string, form: string): HTMLInputElement => {
	const input = document.createElement("input");

	input.type = "number";
	input.className = `${className} input`;
	input.setAttribute("form", form);
	input.disabled = true;
	input.step = "1";

	input.addEventListener("input", updateTradeTotals);

	return input;
};
