import "@/css/index.css"
import UserPfp from "@/components/UserPfp.tsx";
import type {User} from "@/classes.ts";
import Username from "@/components/Username.tsx";

export default function UserRecord({user, showUserOptions = true}: {user: User, showUserOptions: boolean}){
    return (
        <div className={"pfp-and-name"}>
            <UserPfp user={user} />
            <Username user={user} />
            {showUserOptions ? (
                <div className={"user-options"}>
                    <button id={"give"}>Pay</button>
                    <button id={"get"}>Request</button>
                </div>
            ) :(
                <></>
            )}
        </div>
    )
}