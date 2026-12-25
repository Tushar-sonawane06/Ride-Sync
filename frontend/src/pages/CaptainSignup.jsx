import React from 'react'
import { useState } from 'react'
import {Link} from 'react-router-dom'
import { useContext } from 'react'

const CaptainSignup = ()=>{
    const [email,setEmail]= useState('')
    const [password,setPassword]= useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [userData, setUserData]= useState({})

    const submitHandler = (e)=>{
        e.preventDefault()
        setUserData({
            fullName:{
                firstName:firstName,
                lastName:lastName
            },
            email:email,
            password:password,
        })
        setEmail('')
        setPassword('')
        setFirstName('')
        setLastName('')
    }

    return(
        <div>
            <div className='p-7 h-screen flex flex-col justify-between '>
            <div>
            <img className='w-16 mb-10' src="https://commons.wikimedia.org/wiki/File:Uber_logo_2018.png" alt="logo" />
            <form onSubmit={(e)=>{
                submitHandler(e)
            }}>

                <h3 className='text-lg w-full font-medium mb-2'>Whats Our Captain's Name?</h3>
                <div className='flex gap-4 mb-5'>
                    <input 
                    required 
                    value={firstName}
                    onChange={(e)=>setFirstName(e.target.value)}
                    className='bg-[#eeeeee] w-1/2 rounded px-4 py-2 border  text-base placeholder:text-sm'
                    type='text' 
                    placeholder='first name'
                    />
                    <input 
                    required 
                    value={lastName}
                    onChange={(e)=>setLastName(e.target.value)}
                    className='bg-[#eeeeee] w-1/2 rounded px-4 py-2 border text-lg placeholder:text-base'
                    type='text' 
                    placeholder='Last name'
                    />
                </div>

                <h3 className='text-lg font-medium mb-2'>Whats Our Captain's Email?</h3>
                <input 
                    required 
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className='bg-[#eeeeee] mb-6 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    type='email' 
                    placeholder='email@example.com'
                />
                <h3 className='text-lg font-medium mb-2'>Whats your password?</h3>
                <input 
                    required 
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    className='bg-[#eeeeee] mb-6 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    type='password' 
                    placeholder='********'
                />
                <button 
                    className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                >Signup</button>

            </form>
            <p className='text-center'>Already Have An Account?<Link to='/captain-login' className='text-blue-600'>Login Here</Link></p>

            </div>
            <div>
                <p className='text-[10px] leading-tight'>
                This site is rotected by reCAPTCHA and the <span className='underline'>Google Privacy Policy</span> and <span className='underline'>Terms of Service</span> apply.
                </p>
            </div>
        </div>
        </div>
    )
}

export default CaptainSignup;