import * as crypto from "node:crypto";

export class User {
	id: crypto.UUID;
	name: string;
	password_hash: string;
	avatar_url: URL | null = null;
	session_token?: crypto.UUID;
	cash: number = 0;

	constructor(name: string, password: string) {
		this.id = crypto.randomUUID();
		this.name = name;
		this.password_hash = Bun.password.hashSync(password);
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
	shortId: string;
	password_hash: string | null = null;
	admin: User;
	players: User[] = [];
	transactions: Transaction[] = [];

	constructor(admin: User) {
		this.id = crypto.randomUUID();
		this.shortId = crypto.randomUUID().replace("-","").slice(0,6);
		this.admin = admin;
	}
}

export class Transaction {
	id: crypto.UUID;
	initiator: User;
	recipient: User;
	amount: number;
	timestamp: Date;

	constructor(initiator: User, recipient: User, amount: number, timestamp: Date = new Date()) {
		this.id = crypto.randomUUID();
		this.initiator = initiator;
		this.recipient = recipient;
		this.amount = amount;
		this.timestamp = timestamp;
	}
}
