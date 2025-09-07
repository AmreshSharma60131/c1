import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Category from '../pages/Category'
import Details from '../pages/Details'

function Header() {
    return (
        <>

            <header className='bg-amber-500'>
                <div className="container pt-3x">
                    <div className="row mx-auto items-center">
                        <div className="col-lg-3">
                            <Link to={`/`}>
                            <img className='w-[200px]' src="https://lzd-img-global.slatic.net/us/domino/3b870cb043c7f8a9741cbf66329e294e.png" alt="" />
                            </Link>
                        </div>
                        <div className="col-lg-9">
                           <img src="https://img.lazcdn.com/us/domino/45461297-eb3b-4f67-9a4c-f1e00b5a3d6a_NP-1188-140.png_2200x2200q80.png_.webp" alt="" />
                        </div>
                    </div>
                </div>
            </header>



            <nav className="bg-white border-gray-200 dark:bg-gray-900 mt-0">
                <div className="max-w-screen-xl inline flex-wrap items-center justify-between mx-auto">
                    
                    <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-default" aria-expanded="false">
                        <span className="sr-only">Open main menu</span>
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h15M1 7h15M1 13h15" />
                        </svg>
                    </button>
                    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
                        <ul className="font-medium flex flex-col p-4 md:p-0  border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700 justify-center">
                            <li>
                                <Link href="#" className="block py-2 px-3 text-white bg-blue-700 rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500" aria-current="page" to="/">Home</Link>
                            </li>
                            <li>
                                <Link href="#" className="block py-2 px-3 text-white rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" to="/about">About</Link>
                            </li>
                           
                            
                            <li>
                                <Link href="#" className="block py-2 px-3 text-white rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" to="/contact">Contact</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>


        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/about' element={<About/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/category/:cid' element={<Category/>} />
            <Route path='/detail/:id' element={<Details/>} />
           

        </Routes>

        </>
    )
}

export default Header
