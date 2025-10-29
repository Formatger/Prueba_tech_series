import { useState } from 'react';
import './App.css';
import Card from './Card';
import placeholder from './assets/placeholder.png'
import Library from './Library';
import Subheader from './Subheader';

const type = [
  {title:"Series", img: placeholder},
  {title:"Movie", img: placeholder},
]

export default function App() {

  const [tipology, setTipology] = useState('')
  const [showLibrary, setShowLibrary] = useState(false)
  
  return (
    <>
    <Subheader tipology={tipology}/>
    {showLibrary ?
      <div className='App'>
      <Library
        tipology={tipology}
      /> 
      </div> 
      : 
      <div className='App'>
        <div className='Main'>
          {type.map((item)=>
            <Card 
              title={item.title} 
              url={item.img}
              setTipology={setTipology}
              setShowLibrary={setShowLibrary}
            />
          )
          }
        </div>
      </div>

    }
    </>
  );
}
