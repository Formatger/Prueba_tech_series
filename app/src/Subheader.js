import "./subheader.css"


export default function Subheader({tipology}){

    return (
        <>
            <div className="subheader-container">
                <h2>Popular {tipology || 'titles'}</h2>
            </div>
        </>
    )

}