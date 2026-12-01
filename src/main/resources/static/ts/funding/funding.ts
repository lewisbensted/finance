import { handleFetchBalance } from "../balance/handleFetchBalance.js";

const depositToggle = document.getElementById("deposit-toggle");
depositToggle!.addEventListener("click", () => {
	toggleButton("deposit");
});

const withdrawToggle = document.getElementById("withdraw-toggle");
withdrawToggle!.addEventListener("click", () => {
	toggleButton("withdraw");
});

const toggleButton = (buttonId: string) => {
	if (buttonId === "deposit") {
		depositToggle!.classList.add("btn-primary");
        withdrawToggle!.classList.remove("btn-primary");
	} else if (buttonId === "withdraw") {
		withdrawToggle!.classList.add("btn-primary");
        depositToggle!.classList.remove("btn-primary");
	}
};


void handleFetchBalance();
