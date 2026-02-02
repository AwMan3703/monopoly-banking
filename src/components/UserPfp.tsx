import "../css/index.css"

export default function UserPfp({imageUrl, isAdmin}: {imageUrl: string | null, isAdmin: boolean}) {
    return (
        <div style={{}}>
            <div className={"pfp"}>
                {(!!imageUrl || imageUrl === "") ? (
                    <img src={imageUrl}  alt=""/>
                ) : (
                    <>
                        <div style={{
                            backgroundColor: "gray",
                            borderRadius: "100%",
                            width: "40%",
                            height: "40%",
                            marginInline: "auto",
                            marginTop: "20%",
                            opacity: .35
                        }}></div>
                        <div style={{
                            backgroundColor: "gray",
                            borderRadius: "100%",
                            width: "80%",
                            height: "80%",
                            marginInline: "auto",
                            opacity: .35
                        }}></div>
                    </>
                )}
            </div>
            {isAdmin ? (
                <div>Admin</div>
            ) : (
                <></>
            )}
        </div>
    )
}