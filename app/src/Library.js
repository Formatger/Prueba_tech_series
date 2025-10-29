import './library.css';
import Card from './Card';
import data from './data/sample.json'
import { useEffect, useState } from 'react';



export default function Library({tipology}) {

    const dataSeries = data.entries

    console.log ('mira', tipology)

    const [filteredYear, setFilteredYear] = useState(null)
    const [slicedResult, setSlicedResult] = useState('')
    const [filteredData, setFilteredData] = useState([])

    const [buttonSelected, setButtonSelected] = useState(null)



    useEffect(()=> {


        let filteredData = dataSeries
                .filter(item => tipology === item.programType);

        if (filteredYear !== null ) {
            filteredData = filteredData.filter(item => filteredYear === item.releaseYear)
        }

        filteredData = filteredData.sort((a, b) => a.title.localeCompare(b.title))

        if (slicedResult !== ''){
            filteredData = filteredData.slice(0, slicedResult)
        }

        setFilteredData(filteredData);


    }, [filteredYear, slicedResult, dataSeries, tipology]);

    console.log(filteredYear)
    console.log(slicedResult)
    console.log(filteredData)

    return (

        <div className='library-interface'>
            <div className='input-year'>
                <p>Input a year to filter :</p>
                <input
                    className='input-year'
                    type='number'
                    name='filteredYear'
                    value={filteredYear}
                    onChange={input => setFilteredYear(
                        input.target.value === '' ? null : Number(input.target.value)
                    )
                    }
                >
                </input>
            </div>
            <div className='sliced-result'>
                <p>Slice result:</p>
                <button 
                    className={buttonSelected === 5 ? 'button-active': null }
                    onClick={()=>{
                        setSlicedResult(5)
                        setButtonSelected(5)}
                    }> 5  </button>
                <button 
                    className={buttonSelected === 10 ? 'button-active': null }
                    onClick={()=>{
                        setSlicedResult(10)
                        setButtonSelected(10)}
                    }> 10  </button>
                <button 
                    className={buttonSelected === 20 ? 'button-active': null }
                    onClick={()=>{
                        setSlicedResult(20)
                        setButtonSelected(20)}
                    }> 20  </button>
                <button 
                    className={buttonSelected === 'All' ? 'button-active': null }
                    onClick={()=>{
                        setSlicedResult('')
                        setButtonSelected('All')}
                    }> All  </button>

            </div>
            <div className='library-container'>

                {filteredData.map(item=>(
                    <Card
                        title={item.title}
                        url={item.images["Poster Art"].url}
                        description={item.description}
                        releaseYear={item.releaseYear}
                    />
                ))}
            </div>
        </div>
    );
}
