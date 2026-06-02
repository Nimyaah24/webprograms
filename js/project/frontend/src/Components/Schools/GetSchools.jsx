import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { getdata } from '../../Api/api'

const GetSchools = () => {
    const [data , setdata] = useState([])

    useEffect(()=>{
const fetchdata = async()=>{
    const res = await getdata()
    setdata(res.data)
}
fetchdata()


    },[])
  return (
    <div>
        {
            data.map((i,index)=>(
                <div key={index}>

                <h1>{i.title}</h1>
                <p>{i.description}</p>
                <h3>{i.name}</h3>
                </div>

            ))
        }
      
    </div>
  )
}

export default GetSchools
