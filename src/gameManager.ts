import {GameRoom, User} from "@/classes.ts";
import * as crypto from "node:crypto";

const users: User[] = [];
const gameRooms: GameRoom[] = [];

export function userSignup(name: string, password: string) {
	const newUser = new User(name, password);
	users.push(newUser);
	return newUser;
}

export function userLogin(userId: string, password: string): [number, crypto.UUID | null] {
	const targetUser = users.find(user => user.id === userId);
	if (!targetUser) return [1, null]
	if (!targetUser.isPasswordCorrect(password)) return [2, null]

	const sessionToken = targetUser.sessionInit()
	return [0, sessionToken];
}

export function getUser(sessionToken: crypto.UUID): User | undefined {
	return users.find(user => user.session_token === sessionToken)
}

export function isValidSessionToken(candidate: crypto.UUID): boolean {
	return !!getUser(candidate)
}