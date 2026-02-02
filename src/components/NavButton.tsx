import "../css/index.css"

export default function NavButton({title, onClick}: {title: string, onClick: () => void}) {
	return (
		<button className={"nav-button"} onClick={onClick}>
			<span className={"text-secondary"}>{title}</span>
		</button>
	)
}
