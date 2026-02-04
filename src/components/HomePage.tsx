import "@/css/index.css"
import {selfRoom, selfUser} from "@/frontend.tsx";
import UserRecord from "@/components/UserRecord.tsx";
import TransactionRecord from "@/components/TransactionRecord.tsx";

export default function HomePage() {
	return (
		<div className="app-page">
			{[undefined, null, ""].includes(selfRoom.shortId) ? (
				<>
					<h3 className={"text-secondary"}>Please use a Room Link to access game features</h3>
					<p className={"text-secondary"}>Alternatively, enter a Room ID below:</p>
					<input placeholder={"Room ID"}/>
				</>
			) : (
				<>
					<h3 className={"text-secondary"}>GameRoom
						<span className={"text-secondary"} style={{fontFamily: "monospace"}}> {selfRoom.shortId}</span>
					</h3>
					<h2 className={"balance"}>{selfUser.cash.toFixed(2)}</h2>
					<div id={"top-row"}>
						<div>
							<h3 className={"text-secondary"}>Players</h3>
							<ul style={{alignItems: "center"}}>
								{/*@ts-ignore*/}
								<UserRecord user={{name: "some-user"}} style={{maxWidth: "10%"}}/>
								{/*@ts-ignore*/}
								<UserRecord user={selfUser} style={{maxWidth: "10%"}}/>
								{/*@ts-ignore*/}
								<UserRecord user={{name: "some-user"}} style={{maxWidth: "10%"}}/>
								{/*@ts-ignore*/}
								<UserRecord user={{name: "some-user"}} style={{maxWidth: "10%"}}/>
							</ul>
						</div>

						<div>
							<h3 className={"text-secondary"}>Actions</h3>
							<div id={"quick-actions"}>
								<button>Pay a tax</button>
								{/*@ts-ignore*/}
								<button style={{"--button-color": "#71f471"}}>Request a payment</button>
								<button>Buy property</button>
								<button>Gain "Start" money</button>
								<button>...option</button>
							</div>
						</div>
					</div>
					<div>
						<h3 className={"text-secondary"}>My transactions</h3>
						<ul style={{width: "min(calc(100% - 2em), 600px)", marginInline: "auto"}}>
							{/*@ts-ignore*/}
							<TransactionRecord transaction={{initiator: {name: "some-other"}, recipient: selfUser, amount: 5.00, timestamp: new Date()
							}}/>
							{/*@ts-ignore*/}
							<TransactionRecord transaction={{initiator: selfUser, recipient: {name: "some-other"}, amount: 5.00, timestamp: new Date()
							}}/>
						</ul>
					</div>
				</>
			)}
		</div>
	);
}
