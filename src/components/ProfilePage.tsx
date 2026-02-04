import "@/css/index.css"
import {selfRoom, selfUser} from "@/frontend.tsx";
import UserPfp from "@/components/UserPfp.tsx";
import UserRecord from "@/components/UserRecord.tsx";

export default function ProfilePage() {
	return (
		<div className="app-page">
			<h3 className={"text-secondary"}>{selfUser.name}'s Profile</h3>

			<div style={{marginInline:"auto",width:"25%",maxWidth:"150px"}}>
				<UserPfp user={selfUser}/>
			</div>

			<hr />
			<UserRecord user={selfUser} showUserOptions={false} />

			<p className={"text-secondary"} style={{fontSize: "small"}}>My user ID: {selfUser.id}</p>
		</div>
	)
}
