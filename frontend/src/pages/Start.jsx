import React from 'react'
import {Link} from 'react-router-dom'

const Start = ()=>{
    return(
        <div>
            <div className='bg-cover bg-center bg-[url(https://unsplash.com/photos/traffic-light-on-red-light-m8H0Ppm2IVk)] h-screen pt-8 pl-9 flex justify-between flex-col w-full'>
                <img className='w-16 ml-8' src="https://commons.wikimedia.org/wiki/File:Uber_logo_2018.png" alt="logo" />
                <div className='bg-white pb-7 py-4 px-4'>
                    <h2 className='text-[30px] font-bold'>Get Started with RideSync</h2>
                    <Link to='/login' className='flex items-center justify-center w-full bg-black text-white py-3 rounded-lg mt-5'>Continue</Link>
                </div>
            </div>
        </div>
    )
}

export default Start;