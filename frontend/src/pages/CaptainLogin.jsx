import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../context/CaptainContext'

const CaptainLogin = ()=>{

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const {captain, setCaptain} = React.useContext(CaptainDataContext)
    const navigate = useNavigate()

    const submitHandler = async (e)=>{
        e.preventDefault()
        const captain = {
            email:email, 
            password:password
        }

        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/login`,captain)

        if(response.status===200){
            const data = response.data
            setCaptain(data.captain)
            localStorage.setItem('token',data.token)
            navigate('/captain-home')
        }
        
        setEmail('')
        setPassword('')
    }

    return(
        <div className='p-7 h-screen flex flex-col justify-between '>
            <div>
            <img className='w-16 mb-10' src="https://commons.wikimedia.org/wiki/File:Uber_logo_2018.png" alt="logo" />
            <form onSubmit={(e)=>{
                submitHandler(e)
            }}>
                <h3 className='text-lg font-medium mb-2'>Whats your email?</h3>
                <input 
                    required 
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    type='email' 
                    placeholder='email@example.com'
                />
                <h3 className='text-xl mb-2'>Whats your password?</h3>
                <input 
                    required 
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    type='password' 
                    placeholder='********'
                />
                <button 
                    className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                >Login</button>

            </form>
            <p className='text-center'>Wanna Join as a Ca ptain?<Link to='/captain-signup' className='text-blue-600'>Register as a Captain</Link></p>

            </div>
            <div>
                <Link 
                    to='/login'
                    className='flex items-center justify-center mb-5 bg-[#d5622d] text-white font-semibold mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                >Sign in as a User</Link>
            </div>
        </div>
    )
}

export default CaptainLogin;