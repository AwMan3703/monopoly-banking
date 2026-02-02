/**
 * This file is the entry point for the React app, it sets up the root
 * element and renders the App component to the DOM.
 *
 * It is included in `src/index.html`.
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App.tsx";
import type {GameRoom, User} from "@/classes.ts";

// TODO: remove this as it is for testing only
export let selfUser: User = {
	password_hash: "",
	isPasswordCorrect(candidate: string): boolean { return false; },
	sessionInit(): `${string}-${string}-${string}-${string}-${string}` { return crypto.randomUUID(); },
	cash: 1.25,
	id: "d9e56481-3da1-4dd8-9446-a7b6bbba6a2e",
	name: "@test-user"
}
export let selfRoom: GameRoom = {
	admin: selfUser,
	id: "732bf663-3c10-4d85-a95b-a1e716942468",
	password_hash: "",
	players: []
}

const elem = document.getElementById("root")!;
const app = (
	<StrictMode>
		<App />
	</StrictMode>
);

if (import.meta.hot) {
	// With hot module reloading, `import.meta.hot.data` is persisted.
	const root = (import.meta.hot.data.root ??= createRoot(elem));
	root.render(app);
} else {
	// The hot module reloading API is not available in production.
	createRoot(elem).render(app);
}
