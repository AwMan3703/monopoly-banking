import { serve } from "bun";
import index from "./index.html";
import * as gameManager from "./gameManager.ts";
import {getUser, isValidSessionToken, userLogin} from "./gameManager.ts";
import {webSocketMessage, type WebSocketMetaData} from "@/websocketManager.ts";

const server = serve({
	routes: {
		// Serve index.html (frontend) for all unmatched routes.
		"/*": index,

		"/auth/signup": {
			async POST(req) {
				const { username, password } = await req.json();
				if (!username || !password) return Response.json({
					message: "Username and password are required!",
				}, { status: 400 });

				const newUser = gameManager.userSignup(username, password);

				return Response.json({
					message: `User "${newUser.name}" created`,
					userId: newUser.id,
				}, { status: 200 });
			},
		},

		"/auth/login": {
			async POST(req) {
				const { userId, password } = await req.json();
				if (!userId || !password) return Response.json({
					message: "User ID and password are required!",
				}, { status: 400 });

				const [result, sessionToken] = userLogin(userId, password)
				if (result !== 0) return Response.json({
					message: `Login failed: ${ {1: "User doesn't exist", 2: "Password is wrong"}[result] }!`
				}, { status: 403 });

				return Response.json({
					message: `Login successful!`,
					session_token: sessionToken
				}, { status: 200 });
			}
		},

		"/api/users/ws": {
			async GET(req) {
				const { sessionToken } = await req.json();
				if (!sessionToken || !isValidSessionToken(sessionToken)) return Response.json({
					message: "Missing or invalid session token!"
				}, { status: 401 })

				// upgrade the request to a WebSocket
				const success = server.upgrade(req, { data: { owner: getUser(sessionToken)! } })
				console.log(success)

				if (success) {
					return;
				} else {
					return Response.json({
						message: "Upgrade failed!",
					}, { status: 500 });
				}
			}
		},
	},

	websocket: {
		sendPings: true,
		data: {} as WebSocketMetaData,

		message: (ws, message) => {
			const response = webSocketMessage(ws, message)
			ws.send(response)
		},
	},

	development: process.env.NODE_ENV !== "production" && {
		// Enable browser hot reloading in development
		hmr: true,
		// Echo console logs from the browser to the server
		console: true,
	},
});

console.log(`🚀 Server running at ${server.url}`);
