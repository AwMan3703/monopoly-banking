
import type { ServerWebSocket } from "bun";
import type {User} from "@/classes.ts";

export type WebSocketMetaData = {
    owner: User
}



const userWebsockets: ServerWebSocket[] = [];


export function webSocketMessage(ws: ServerWebSocket<WebSocketMetaData>, message: string | Buffer<ArrayBuffer>) {
    switch (message) {}

    return ""
}