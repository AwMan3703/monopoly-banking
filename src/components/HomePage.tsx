import "../css/index.css"
import {selfUser} from "@/frontend.tsx";

export default function HomePage() {
	return (
		<div className="app-page">
			<h3 className={"text-secondary"}>GameRoom</h3>
			<h2 className={"balance"}>{selfUser.cash.toFixed(2)}</h2>

			<h3 className={"text-secondary"}>Players</h3>
			<p>Player list</p>

			<div id={"quick-actions"}>
				<button>Pay a player</button>
				<button>Request a payment</button>
				<button>Buy property</button>
				<button>"Start" money</button>
			</div>

			<h3 className={"text-secondary"}>My transactions</h3>
			<p>Transaction list</p>
		</div>
	);
}
