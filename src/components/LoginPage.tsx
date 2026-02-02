import "../css/index.css"
import {useState, useEffect} from "react";

function Form({type}: {type: "signup" | "login"}) {
    switch (type) {
        case "login":
            return (
                <form>
                    <p>Log in</p>
                    <input type={"text"} placeholder={"username"}/>
                    <input type={"password"} placeholder={"password"}/>
                </form>
            )
        case "signup":
            return (
                <form>
                    <p>Sign up</p>
                    <input type={"text"} placeholder={"username"}/>
                    <input type={"password"} placeholder={"password"}/>
                    <input type={"password"} placeholder={"repeat password"}/>
                </form>
            )
    }
}

export default function LoginPage() {
    const [form, setForm] = useState<"signup" | "login">("login")

    const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(e.target.checked ? "signup" : "login");
    };

    return (
        <div className="app-page">
            <h1>Please log in</h1>
            <input
                id="login-signup-toggle"
                type="checkbox"
                onChange={handleToggle}
            />
            <label htmlFor="login-signup-toggle">Sign up instead</label>
            <Form type={form} />
        </div>
    )
}
