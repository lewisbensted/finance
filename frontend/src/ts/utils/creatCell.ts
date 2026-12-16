export const createCell = (className: string): HTMLTableCellElement => {
	const cell = document.createElement("td");
	cell.classList.add(className);

	const spinner = document.createElement("div");
	spinner.className = "spinner-border spinner-border-sm text-primary";
	spinner.setAttribute("role", "status");

	const label = document.createElement("span");
	label.className = "visually-hidden";
	label.textContent = "Loading...";

	spinner.appendChild(label);
	cell.appendChild(spinner);

	return cell;
};
