import "../css/index.css";
import {useState} from "react";
import HomePage from "@/components/HomePage.tsx";
import ProfilePage from "@/components/ProfilePage.tsx";
import NotFoundPage from "@/components/NotFoundPage.tsx";
import NavButton from "@/components/NavButton.tsx";


export default function App() {
	const [route, setRoute] = useState(window.location.pathname);

	const navigate = (to: string) => {
		window.history.pushState(null, "", to);
		setRoute(to);
	}

	const Page = () => {
		switch (route) {
			case "/":
			case "/home":
				return <HomePage />;
			case "/profile":
				return <ProfilePage />;
			default:
				return <NotFoundPage />
		}
	}

	return (
		<div className="app">
			<Page />
			<nav>
				<NavButton title={"Home"} onClick={() => navigate("/home")} />
				<NavButton title={"Profile"} onClick={() => navigate("/profile")} />
			</nav>
		</div>
	);
}

