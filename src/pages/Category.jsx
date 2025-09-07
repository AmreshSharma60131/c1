import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { categoryData, productsData } from '../Data'

function Category() {
  let { cid } = useParams()
  let data =productsData.filter((a)=>a.category==cid)
  return (
    <>

      <div className="container py-4">
        <h3>Product of Category {cid}</h3>
         <div className="row">
                    {data.map((a) => (
                      <div className="col-lg-3" key={a.id}>
                        <div className="shadow p-2">
                          <img className='w-[100%] h-[300px] ' src={a.image} alt="" />
                           <p> <Link to={`/detail/${a.id}`}>{a.title}</Link> </p>
                       
                          <button className='bg-blue-700 text-white p-1 rounded'>Add to Cart </button>
                        </div>
                      </div>
                    ))}
                  </div>
      </div>
    </>
  )
}

export default Category
