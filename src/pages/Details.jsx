import React from 'react'
import { useParams } from 'react-router-dom'
import { productsData } from '../Data'

function Details() {
  let {id}=useParams()
  let data= productsData.find((a)=>a.id==id)
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-lg-3">
            <img src={data.image} alt="" />
          </div>

          <div className="col-lg-9">
            <h2>{data.title}</h2>
            <p>{data.description}</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Details
