import { createHolding, currentHoldingsMap } from "../holding/holdingOperations";
import { HoldingDTO } from "../types/Holding";
import { createCell } from "../utils/creatCell";
import { createInput } from "../utils/createInput";
import { applyDomUpdates, domUpdates } from "../utils/domUpdates";
import { updateTableUI } from "../utils/updateTableUI";

export const appendHoldings = (holdings: HoldingDTO[]) => {
	const tbody = document.querySelector<HTMLTableSectionElement>(".table-container tbody");
	if (!tbody) return;
	const sentinel = tbody.querySelector("#scroll-sentinel");

	holdings.forEach((holding) => {
		const row = document.createElement("tr");

		row.classList.add("holding");
		row.dataset.symbol = holding.symbol;
		row.dataset.companyName = holding.companyName ?? "";
		row.dataset.shares = String(holding.shares);

		const nameCell = document.createElement("td");
		nameCell.classList.add("name");
		nameCell.textContent = holding.companyName ?? "";

		const symbolCell = document.createElement("td");
		symbolCell.classList.add("symbol");
		symbolCell.textContent = holding.symbol;

		const sharesCell = document.createElement("td");
		sharesCell.classList.add("current-shares");
		sharesCell.textContent = String(holding.shares);

		const priceCell = createCell("price");
		const valueCell = createCell("value");

		const sellCell = document.createElement("td");
		sellCell.appendChild(createInput("sell-input", "sell-form"));

		const buyCell = document.createElement("td");
		buyCell.appendChild(createInput("buy-input", "buy-form"));

		row.append(nameCell, symbolCell, sharesCell, priceCell, valueCell, sellCell, buyCell);

		const item = createHolding(row, holding.symbol, holding.companyName, holding.shares);

		currentHoldingsMap.set(holding.symbol, item);

		tbody.insertBefore(row, sentinel);
	});
};
