import "../css/index.css";
import {useEffect, useState} from "react";
import HomePage from "@/components/HomePage.tsx";
import ProfilePage from "@/components/ProfilePage.tsx";
import NotFoundPage from "@/components/NotFoundPage.tsx";
import NavButton from "@/components/NavButton.tsx";
import LoginPage from "@/components/LoginPage.tsx";
import AppBackground from "@/components/AppBackground.tsx";

const SESSION_TOKEN_KEY = "SESSION-TOKEN";

function Page({route}: {route: string}) {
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

export default function App() {
	const [sessionToken, setSessionToken] = useState(() => {
		if (typeof window !== "undefined") {
			return localStorage.getItem(SESSION_TOKEN_KEY) || null;
		}
		return null;
	});
	useEffect(() => {
		localStorage.setItem(SESSION_TOKEN_KEY, sessionToken || "");
	}, [sessionToken]);
	const [route, setRoute] = useState(() => window.location.pathname);

	const isLoggedIn = !!sessionToken;

	const navigate = (to: string) => {
		window.history.pushState(null, "", to);
		setRoute(to);
	}

	return (
		<div className={`app`}>
			<AppBackground/>
			{!!isLoggedIn ? ( // TODO: change this to !isLoggedIn
				<LoginPage />
			) : (
				<div className="page-navigation">
					<Page route={route} />
					<nav>
						<NavButton title={"Home"} onClick={() => navigate("/home")}/>
						<NavButton title={"Profile"} onClick={() => navigate("/profile")}/>
						<NavButton title={"Settings"} onClick={() => navigate("/settings")}/>
						<div id={"filler"}></div>
					</nav>
				</div>
			)}
		</div>
	);
}

