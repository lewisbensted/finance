export type RegisterForm = HTMLFormElement & {
	username: HTMLInputElement;
	lastName: HTMLInputElement;
	email: HTMLInputElement;
	password: HTMLInputElement;
	passwordRepeat: HTMLInputElement;
};

export type LoginForm = HTMLFormElement & {
	username: HTMLInputElement;
	password: HTMLInputElement;
};