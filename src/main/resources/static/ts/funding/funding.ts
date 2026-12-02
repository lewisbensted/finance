import { handleFetchBalance } from "../balance/handleFetchBalance.js";

const depositToggle = document.getElementById("deposit-toggle");
depositToggle!.addEventListener("click", () => {
	toggleButton("deposit");
});

const withdrawToggle = document.getElementById("withdraw-toggle");
withdrawToggle!.addEventListener("click", () => {
	toggleButton("withdraw");
});

export const depositBtn = document.getElementById("deposit-btn")!;
export const withdrawBtn = document.getElementById("withdraw-btn")!;
export const fundInput = document.querySelector<HTMLInputElement>(".fund-input");
export const fundSpinner = document.querySelector<HTMLElement>(".fund-spinner")!;

void handleFetchBalance();

const toggleButton = (buttonId: string) => {
	if (buttonId === "deposit") {
		depositToggle!.classList.add("btn-primary");
		withdrawToggle!.classList.remove("btn-primary");
		withdrawBtn!.style.display = "none";
		depositBtn!.style.display = "";
	} else if (buttonId === "withdraw") {
		withdrawToggle!.classList.add("btn-primary");
		depositToggle!.classList.remove("btn-primary");
		depositBtn!.style.display = "none";
		withdrawBtn!.style.display = "";
	}
};

