import "@/css/index.css"

const generateBlobs = (count = 5 + Math.random() * 5) => {
    const blobs = [];
    const colors = [
        '#4bd2f1',
        '#f9ca24',
        '#f39e3f',
        '#fd5351',
        '#de00e6',
        '#705dff'
    ];
    const offset = () => (Math.random() * 150) - 50
    const corner = () => Math.random() * 100
    for (let i = 0; i < count; i++) {
        const size = 50 + Math.random() * 600
        blobs.push({
            id: `blob-${i}`,
            left: `${offset()}%`,
            top: `${offset()}%`,
            size: `${size}px`,
            corners: [corner(), corner(), corner(), corner()],
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
        });
    }
    return blobs;
};

export default function AppBackground() {
    return (
        <div className="app-background">{
            generateBlobs().map(blob => (
                <li
                    key={blob.id}
                    id={blob.id}
                    className={"background-blob"}
                    style={{
                        left: blob.left,
                        top: blob.top,
                        width: blob.size,
                        height: blob.size,
                        backgroundColor: blob.backgroundColor,
                        borderTopLeftRadius: `${blob.corners[0]}%`,
                        borderTopRightRadius: `${blob.corners[1]}%`,
                        borderBottomLeftRadius: `${blob.corners[2]}%`,
                        borderBottomRightRadius: `${blob.corners[3]}%`
                    }}
                ></li>
            ))
        }</div>
    )
}