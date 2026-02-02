import "../css/index.css"
import {selfRoom, selfUser} from "@/frontend.tsx";
import UserPfp from "@/components/UserPfp.tsx";

export default function ProfilePage() {
	return (
		<div className="app-page">
			<h3 className={"text-secondary"}>{selfUser.name}'s Profile</h3>

			<div style={{paddingInline: "40%"}}>
				<UserPfp imageUrl={null} isAdmin={selfRoom.admin === selfUser}/>
			</div>

			<p className={"text-secondary"} style={{fontSize: "small"}}>My user ID: {selfUser.id}</p>
		</div>
	)
}
