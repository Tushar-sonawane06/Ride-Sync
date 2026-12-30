import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CaptainDetails from '../components/CaptainDetails'
import RidePopUp from '../components/RidePopUp'
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'
import ConfirmRidePopup from '../components/ConfirmRidePopup'

const CaptainHome = ()=>{

    const [ridePopupPanel, setRidePopupPanel] = useState(true)
    const [confirmRidePopupPanel, setConfirmRidePopupPanel] = useState(false)
    
    const ridePopupPanelRef = useRef(null)
    const confirmRidePopupPanelRef = useRef(null)


    useGSAP(()=>{
        if(ridePopupPanel){
            gsap.to(ridePopupPanelRef.current,{
                transform:'translateY(0%)'
            })
        }else{
            gsap.to(ridePopupPanelRef.current,{
                transform:'translateY(100%)'
            })
        }
    },[ridePopupPanel])

    useGSAP(()=>{
        if(confirmRidePopupPanel){
            gsap.to(confirmRidePopupPanelRef.current,{
                transform:'translateY(0%)'
            })
        }else{
            gsap.to(confirmRidePopupPanelRef.current,{
                transform:'translateY(100%)'
            })
        }
    },[confirmRidePopupPanel])

    return (
      <div className="h-screen">
        <div className="fixed p-6 top-0 flex items-center justify-between w-screen">
          <img
            className="w-16"
            src="Ride-Sync\frontend\src\assests\uber logo.png"
            alt=""
          />
          <Link
            to="/captain-home"
            className=" h-10 w-10 bg-white flex items-center justify-center rounded-full"
          >
            <i className="text-lg font-medium ri-logout-box-r-line"></i>
          </Link>
        </div>
        <div className="h-3/5">
          <img
            className="h-full w-full object-cover"
            src="frontend\src\assests\map.webp"
            alt="map"
          />
        </div>
        <div className="h-2/5 p-6">
          <CaptainDetails />
        </div>

        <div
          ref={ridePopupPanelRef}
          className="translate-y-full fixed w-full z-10 bottom-0 bg-white px-3 py-6 py-12"
        >
          <RidePopUp
            setRidePopupPanel={setRidePopupPanel}
            setConfirmRidePopupPanel={setConfirmRidePopupPanel}
          />
        </div>

        <div
          ref={confirmRidePopupPanelRef}
          className="translate-y-full fixed w-full h-screen z-10 bottom-0 bg-white px-3 py-6 py-12"
        >
          <ConfirmRidePopup
            setRidePopupPanel={setRidePopupPanel}
            setConfirmRidePopupPanel={setConfirmRidePopupPanel}
          />
        </div>
      </div>
    );
}

export default CaptainHome