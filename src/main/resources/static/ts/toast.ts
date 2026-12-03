import type { ErrorDTO } from "./types/ApiResponse.js";
import type { OperationType } from "./types/Transaction.js";

export const displayToast = (title: string, successes: string[], failures: string[]) => {
	const toastTitle = document.getElementById("toastTitle")!;
	const list = document.getElementById("toastList")!;

	toastTitle.textContent = title;
	list.replaceChildren();

	for (const message of successes) {
		const li = document.createElement("li");
		li.className = "text-success";
		li.textContent = `✔ ${message}`;
		list.appendChild(li);
	}

	for (const message of failures) {
		const li = document.createElement("li");
		li.className = "text-danger";
		li.textContent = `✖ ${message}`;
		list.appendChild(li);
	}

	const toast = bootstrap.Toast.getOrCreateInstance(
		document.getElementById("transactionToast")!,
		{
			autohide: false,
		},
	);

	toast.show();
};
