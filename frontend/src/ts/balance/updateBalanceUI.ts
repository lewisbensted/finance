import { getBalanceState } from "./balance.js";

const balanceCell = document.querySelector<HTMLElement>("#balance-cell")!;
const tradingFooter = document.querySelector<HTMLElement>(".table-footer");

export const updateBalanceUI = () => {
	const balanceState = getBalanceState();
	const balance = balanceState?.balance;

	if (tradingFooter) tradingFooter.style.display = balanceState ? "" : "none";
	balanceCell.textContent =
		balanceState == null || balance === undefined ? "$--" : `$${balance.toFixed(2)}`;
	balanceCell.style.color = balanceState == null || balanceState.isStale ? "red" : "";
};
