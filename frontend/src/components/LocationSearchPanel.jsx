import React from "react"

const LocationSearchPanel = (props)=>{

    const locations = [
        "24B,Near Kapoors Cafe, sheeryans coding school, Bhopal",
        "12A,Near Singhania Cafe, sheeryans coding school, Bhopal",
        "16C,Near Sharma Cafe, sheeryans coding school, Bhopal",
        "18D,Near Malhotra Cafe, sheeryans coding school, Bhopal"
    ]
    
    return(
        <div>
            {/* sample data */}

            {
                locations.map((location, index)=>{
                    return <div key={index} onClick={()=>{
                        props.setVehiclePanel(true)
                        props.setPanelOpen(false)
                    }} className="my-4 border-2 p-3 rounded-xl items-center my-2 border-grey-50 active:border-bleckflex items-center gap-4 justify-start">
                        <h2 className="bg-[#eee] h-8 flex items-center justify-center w-12 rounded-full " ><i className="ri-map-pin-fill"></i></h2>
                        <h4 className="font-medium ">{location}</h4>
                    </div>
                })
            }
        </div>
    )
}

export default LocationSearchPanel