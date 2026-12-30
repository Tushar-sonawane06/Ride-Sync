import React from 'react'
import { useState } from 'react'
import {Link} from 'react-router-dom'
import { useContext } from 'react'
import { CaptainDataContext } from '../context/CaptainContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CaptainSignup = ()=>{

    const navigate = useNavigate()

    const [email,setEmail]= useState('')
    const [password,setPassword]= useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [vehicleColor, setVehicleColor] = useState('')
    const [vehiclePlate, setVehiclePlate] = useState('')
    const [vehicleCapacity, setVehicleCapacity] = useState('')
    const [vehicleType, setVehicleType] = useState('')

    const {captain, setCaptain} = React.useContext(CaptainDataContext)

    const submitHandler = async (e)=>{
        e.preventDefault()
        const captainData = {
            fullname:{
                firstname:firstName,
                lastname:lastName
            },
            email:email,
            password:password,
            vehicle:{
                color:vehicleColor,
                plate:vehiclePlate,
                capacity:vehicleCapacity,
                vehicleType:vehicleType
            }
        }

        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/register`,captainData)

        if(response.status==201){
            const data = response.data
            setCaptain(data.captain)
            localStorage.setItem('token',data.token)
            navigate('/captain-home')
        }

        setEmail('')
        setPassword('')
        setFirstName('')
        setLastName('')
        setVehicleCapacity('')
        setVehicleColor('')
        setVehiclePlate('')
        setVehicleType('')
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

                <h3 className='text-lg font-medium mb-2'>Vehicle Information</h3>
                <select 
                    required 
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                    className='bg-[#eeeeee] mb-5 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                >
                    <option value='' disabled>Select vehicle type</option>
                    <option value='car'>Car</option>
                    <option value='auto'>Auto</option>
                    <option value='motorcycle'>Motorcycle</option>
                </select>

                <h3 className='text-lg font-medium mb-2'>Vehicle Color</h3>
                <input 
                    required 
                    value={vehicleColor}
                    onChange={(e) => setVehicleColor(e.target.value)}
                    className='bg-[#eeeeee] mb-5 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    type='text' 
                    placeholder='Vehicle color'
                />

                <h3 className='text-lg font-medium mb-2'>Vehicle Plate</h3>
                <input 
                    required 
                    value={vehiclePlate}
                    onChange={(e) => setVehiclePlate(e.target.value)}
                    className='bg-[#eeeeee] mb-5 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    type='text' 
                    placeholder='Vehicle plate number'
                />

                <h3 className='text-lg font-medium mb-2'>Vehicle Capacity</h3>
                <input 
                    required 
                    value={vehicleCapacity}
                    onChange={(e) => setVehicleCapacity(e.target.value)}
                    className='bg-[#eeeeee] mb-6 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    type='number' 
                    placeholder='Vehicle capacity'
                />

                <button 
                    className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                >Create Captain Account</button>

            </form>
            <p className='text-center'>Already Have An Account?<Link to='/captain-login' className='text-blue-600'>Login Here</Link></p>

            </div>
            <div>
                <p className='text-[10px] mt-6 leading-tight'>
                This site is rotected by reCAPTCHA and the <span className='underline'>Google Privacy Policy</span> and <span className='underline'>Terms of Service</span> apply.
                </p>
            </div>
        </div>
        </div>
    )
}

export default CaptainSignup;