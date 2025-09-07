import React from 'react'
import { categoryData, productsData } from '../Data'
import { Link } from 'react-router-dom'
import Category from './Category'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';



// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

function Home() {
  return (
    <>
      <section>
        <div className="container flex gap-4">
          <div className="col-lg-3 ">
            <ul className="list-group text-xl a uppercase">
              {categoryData.map((a) => (
                <li className="list-group-item" key={a}>
                  <Link to={`category/${a}`}>
                    {a}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-9 md:block hidden">
            <Swiper
              spaceBetween={30}
              centeredSlides={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              navigation={true}
              modules={[Autoplay, Pagination, Navigation]}
              className="mySwiper h-[250px]"
            >
              <SwiperSlide><img src="https://img.lazcdn.com/us/domino/5f2af6c6-7138-4b6b-a847-26eb3c9accf7_NP-1976-688.jpg_2200x2200q80.jpg_.webp" alt="" /></SwiperSlide>
              <SwiperSlide><img src="https://img.lazcdn.com/us/domino/503717d3-d784-4385-81b2-c92982a67958_NP-1976-688.jpg_2200x2200q80.jpg_.webp" alt="" /></SwiperSlide>
              <SwiperSlide><img src="https://img.lazcdn.com/us/domino/5d2e439e-874e-43e7-884d-477231f770d5_NP-1976-688.jpg_2200x2200q80.jpg_.webp" alt="" /></SwiperSlide>
              <SwiperSlide><img src="https://img.lazcdn.com/us/domino/d5bca32c-70ca-4dbd-a8d4-84109f2c70c8_NP-1976-688.jpg_2200x2200q80.jpg_.webp" alt="" /></SwiperSlide>
              <SwiperSlide><img src="https://img.lazcdn.com/us/domino/c6aeb09c-a6ac-47b7-99cb-0782cbbcb43a_NP-1976-688.jpg_2200x2200q80.jpg_.webp" alt="" /></SwiperSlide>
              <SwiperSlide><img src="https://img.lazcdn.com/us/domino/93a4f8b1-a6f8-43a3-9c25-e10f7be14a5b_NP-1976-688.jpg_2200x2200q80.jpg_.webp" alt="" /></SwiperSlide>
            </Swiper>
            
          </div>
        </div>
      </section>

      <section>
        <div className="container text-amber-600">
          <h2 className=''>All Product</h2>
          <div className="row">
            {productsData.map((a) => (
              <div className="col-lg-3" key={a.id}>
                <div className="shadow p-2">
                  <img className='img' src={a.image} alt="" />
                  <p> <Link to={`/detail/${a.id}`}>{a.title}</Link> </p>
                  <button className='bg-blue-700 text-white p-1 rounded'>Add to Cart </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </>
  )
}

export default Home
