import * as crypto from "node:crypto";

export class User {
	id: crypto.UUID;
	name: string;
	password_hash: string;
	session_token?: crypto.UUID;

	cash: number

	constructor(name: string, password: string) {
		this.id = crypto.randomUUID();
		this.name = name;
		this.password_hash = Bun.password.hashSync(password);
		this.cash = 0
	}

	isPasswordCorrect(candidate: string) {
		return Bun.password.verifySync(candidate, this.password_hash);
	}

	sessionInit() {
		this.session_token = crypto.randomUUID();
		return this.session_token;
	}
}

export class GameRoom {
	id: crypto.UUID;
	password_hash: string | null;
	admin: User;
	players: User[];

	constructor(admin: User) {
		this.id = crypto.randomUUID();
		this.admin = admin;
		this.players = [];
		this.password_hash = null;
	}
}
