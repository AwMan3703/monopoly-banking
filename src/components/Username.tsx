import "@/css/index.css"
import type {User} from "@/classes.ts";
import {selfRoom, selfUser} from "@/frontend.tsx";

export default function Username({user}: {user: User}) {
    return (
        <span className={`username ${selfRoom.admin === user && "admin"}`}>{user === selfUser ? "Me" : user.name}</span>
    )
}