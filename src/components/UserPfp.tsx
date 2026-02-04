import "@/css/index.css"
import type {User} from "@/classes.ts";
import {selfRoom} from "@/frontend.tsx";

export default function UserPfp({user}: {user: User}) {
    return (
        <div className={`pfp ${selfRoom.admin === user && "admin"}`}>
            {!user.avatar_url?.pathname ? (
                <>
                    <div className={"default-pfp-drawing"} style={{
                        width: "40%",
                        height: "40%",
                        marginTop: "20%",
                    }}></div>
                    <div className={"default-pfp-drawing"} style={{
                        width: "80%",
                        height: "80%",
                    }}></div>
                </>
            ) : (
                <img src={user.avatar_url?.toString()} alt=""/>
            )}
        </div>
    )
}