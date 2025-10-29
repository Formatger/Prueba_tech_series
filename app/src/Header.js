import "./header.css"


export default function Header(){

    return (
        <>
            <div className="header-container">
                <h1 style={{textShadow:'1px 1px 5px black'}}>DEMO Streaming</h1>
                <div className="header-buttons">
                    <button className="button-log">Log In</button>
                    <button className="button-trial">Start your free trial</button>
                </div>
            </div>
        </>
    )

}