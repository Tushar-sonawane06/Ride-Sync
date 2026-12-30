import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import FinishRide from "../components/FinishRide";

const CaptainRiding= (props)=>{

    const [finishRidePanel,setFinishRidePanel] = useState(false)
    const finishRidePanelRef = useRef(null)

    useGSAP(()=>{
        if(finishRidePanel){
            gsap.to(finishRidePanelRef.current,{
                transform:'translateY(0%)'
            })
        }else{
            gsap.to(finishRidePanelRef.current,{
                transform:'translateY(100%)'
            })
        }
    },[finishRidePanel])

    return (
      <div className="h-screen relative">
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
        <div className="h-4/5">
          <img
            className="h-full w-full object-cover"
            src="frontend\src\assests\map.webp"
            alt="map"
          />
        </div>
        <div
          onClick={() => {
            setFinishRidePanel(true);
          }}
          className="h-1/5 p-6 flex items-center justify-between bg-yellow-400 relative"
        >
          <h5 className="p-1 text-center w-[95%] absolute top-0 bg-red-500">
            <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
          </h5>
          <h4 className="text-xl font-semibold">4 KM Away</h4>
          <button className="bg-green-600 text-white font-semibold p-3 px-10 rounded-lg">
            Complete Ride
          </button>
        </div>
        <div
          ref={finishRidePanelRef}
          className="translate-y-full fixed w-full h-screen z-10 bottom-0 bg-white px-3 py-6 py-12"
        >
          <FinishRide setFinishRidePanel={setFinishRidePanel} />
        </div>
      </div>
    );
}

export default CaptainRiding