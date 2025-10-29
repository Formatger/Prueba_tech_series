
import './popupbox.css'
export default function PopUpBox({title, description, releaseYear, url, setShowPopUp}){

    return(
        <>
            <div className="pop-container">
                <div>
                    <p>({title})</p>
                    <p>({description})</p>
                    <p>({releaseYear})</p>
                    <p>({url})</p>
                </div>
                <button
                    onClick={()=>setShowPopUp(false)}
                >
                    Close
                </button>
            </div>
        </>
    )
}
    