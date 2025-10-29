import {useState} from "react"
import "./card.css"
import PopUpBox from './PopUpBox'




export default function Card({title, url, description, releaseYear, setTipology, setShowLibrary}){

    const [showPopUp, setShowPopUp] = useState(false)

    function loadPage(title){
        setTipology(title.toLowerCase())
        setShowLibrary(true)
    }

    return(
        <>
            <div className="container-card">
                {title.toLowerCase() === 'series' || title.toLowerCase()==='movie'? (
                    <>
                        <button className="container-image"
                            style={{
                                backgroundColor: "black",
                                backgroundImage: `url(${url})`,
                                backgroundSize:'cover',
                                backgroundPosition: 'center'
                            }}
                            onClick={()=>loadPage(title)}
                        >
                            <h2 style={{color:'white'}}>{title.toUpperCase()}</h2>
                        </button>
                        <div className="container-text">
                            Popular {title}
                        </div>
                    </>
                ) : (
                    <>
                        <div className="container-image"
                            style={{
                                backgroundColor: "rgba(0,0,0,0.01)",
                                backgroundImage: `url(${url})`,
                                backgroundSize:'contain',
                                objectFit:'contain',
                                backgroundRepeat:'no-repeat',
                                backgroundPosition: 'center'
                            }
                        }
                        >
                        </div>
                        <button 
                            className="container-text-button"
                            onClick={()=>setShowPopUp(true)}
                            >
                            {title}
                        </button>
                    </>
                    )
                }
            </div>
            {showPopUp &&
                <PopUpBox
                    title={title}
                    description={description}
                    releaseYear={releaseYear}
                    url={url}
                    setShowPopUp={setShowPopUp}
                />}  
        </>
    )
}   
