import React, { useState } from 'react'
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'
import 'remixicon/fonts/remixicon.css'
import { useRef } from 'react'
import LocationSearchPanel from '../components/LocationSearchPanel'
import VehiclePanel from '../components/VehiclePanel'
import ConfirmRide from '../components/ConfirmRide'
import LookingForDriver from '../components/LookingForDriver'
import WaitingForDriver from '../components/WaitingForDrive'

const Home=()=>{
    const [pickUP, setPickup] = useState('')
    const [destination, setDestination] = useState('')
    const [panelOpen, setPanelOpen] = useState(false)
    const [vehiclePanel, setVehiclePanel] = useState(false)
    const [confirmRidePanel, setConfirmRidePanel] = useState(false)
    const [vehicleFound, setVehicleFound] = useState(false)
    const [waitingForDriver, setWaitingForDriver] = useState(false)
    const vehicleFoundRef = useRef(null)
    const panelRef = useRef(null)
    const panelCloseRef = useRef(null)
    const vehiclePanelRef = useRef(null)
    const confirmRidePanelRef = useRef(null)
    const waitingForDriverRef = useRef(null)

    const submitHandler = (e)=>{
        e.preventDefault()
    }

    useGSAP(()=>{
        if(panelOpen){
            gsap.to(panelRef.current,{
                height:'70%',
                padding:24
            })
            gsap.to(panelCloseRef.current,{
                opacity:1
            })
        }else{
            gsap.to(panelRef.current,{
                height:'0%',
                padding:0
            })
            gsap.to(panelCloseRef.current,{
                opacity:0
            })
        }
    },[panelOpen])


    useGSAP(()=>{
        if(vehiclePanel){
            gsap.to(vehiclePanelRef.current,{
                transform:'translateY(0%)'
            })
        }else{
            gsap.to(vehiclePanelRef.current,{
                ransform:'translateY(100%)'
            })
        }
    },[vehiclePanel])

    useGSAP(()=>{
        if(confirmRidePanel){
            gsap.to(confirmRidePanelRef.current,{
                transform:'translateY(0%)'
            })
        }else{
            gsap.to(confirmRidePanelRef.current,{
                ransform:'translateY(100%)'
            })
        }
    },[confirmRidePanel])

    useGSAP(()=>{
        if(vehicleFound){
            gsap.to(vehicleFoundRef.current,{
                transform:'translateY(0%)'
            })
        }else{
            gsap.to(vehicleFoundRef.current,{
                ransform:'translateY(100%)'
            })
        }
    },[vehicleFound])

    useGSAP(()=>{
        if(waitingForDriver){
            gsap.to(waitingForDriverRef.current,{
                transform:'translateY(0%)'
            })
        }else{
            gsap.to(waitingForDriverRef.current,{
                ransform:'translateY(100%)'
            })
        }
    },[waitingForDriver])

    return (

        <div className='h-screen relative overflow-hidden'>
            <img className='w-16 absolute left-5 top-5' src="frontend\src\assests\uber logo.png" alt="uber logo" />

            <div onClick={()=>{
                setVehiclePanel(false)
            }} className=' h-screen w-screen '>

                <img className='h-full w-full object-cover' src='frontend\src\assests\map.webp' alt='map' />

            </div>

            <div className='h-screen flex flex-col justify-end absolute top-0 w-full'>
                <div className='h-[30%] p-5 bg-white relative'>
                    <h5 ref={panelCloseRef} onClick={()=>{
                        setPanelOpen(false)
                    }} className='absolute opacity-0 right-6 top-6 text-2xl'>
                        <i className="ri-arrow-down-wide-line"></i>
                    </h5>
                    <h4 className='text-2xl font-semibold'>Find A Trip</h4>

                    <form onSubmit={(e)=>{
                        submitHandler(e)
                    }}>
                        <div className="line absolute h-16 w-1 top-[45%] left-10 bg-grey-900 rounded-full"></div>
                        <input
                            onClick={()=>{
                                setPanelOpen(true)
                            }}
                            value={pickUP}
                            onChange={(e)=>{
                                setPickup(e.target.value)
                            }}
                            className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-5'
                            type='text'
                            placeholder='Add A Pickup Location'
                        />
                        <input 
                            onClick={()=>{
                                setPanelOpen(true)
                            }}
                            value={destination}
                            onChange={(e)=>{
                                setDestination(e.target.value)
                            }}
                            className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-3'
                            type="text" 
                            placeholder='Enter Your Destination' 
                        />

                    </form>
                </div>

                <div ref={panelRef} className=' bg-white h-0'>
                    <LocationSearchPanel  setPanelOpen={setPanelOpen} setVehiclePanel={setVehiclePanel} />
                </div>
            </div>

            <div ref={vehiclePanelRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-12'>
                <VehiclePanel setConfirmRidePanel={setConfirmRidePanel} setVehiclePanel={setVehiclePanel} />
            </div>

            <div ref={confirmRidePanelRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-6 py-12'>
                <ConfirmRide setConfirmRidePanel={setConfirmRidePanel} setVehicleFound={setVehicleFound} /> 
            </div>

            <div ref={vehicleFoundRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-6 py-12'>
                <LookingForDriver setVehicleFound={setVehicleFound} />
            </div>

            <div ref={waitingForDriverRef} className='fixed w-full z-10 bottom-0 bg-white px-3 py-6 py-12'>
                <WaitingForDriver waitingForDriver={waitingForDriver} />
            </div>
        </div>
    )
}

export default Home;