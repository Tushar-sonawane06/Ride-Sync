import React from 'react'

const VehiclePanel = (props)=>{
    return (
        <div>
            <h5 className="p-1 text-center w-[93%] absolute top-0 bg-red-500" onClick={()=>{
                    props.setVehiclePanel(false)
                }}><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
            </h5>
            <h3 className='text-2xl font-semibold mb-5'>Choose a Vehicle</h3>
                <div onClick={()=>{
                    props.setConfirmRidePanel(true)
                }} className='flex w-full border-2 active:border-black mb-2 rounded-xl p-3  items-center justify-between'>
                    <img className='h-10' src="frontend\src\assests\uber car.png" alt='uber car' />
                    <div className='-ml-2 w-1/2 '>
                        <h4 className='font-medium text-base'>UberGo <i className="ri-user-fill"></i><span>4</span></h4>
                        <h5 className='font-medium text-sm'>2 mins away</h5>
                        <p className='font-normal text-xs text-grey-600'>Affortable, compact rides</p>
                    </div>
                    <h2 className='text-lg font-semibold'>$25.88</h2>
                </div>

                <div onClick={()=>{
                    props.setConfirmRidePanel(true)
                }} className='flex w-full border-2 active:border-black mb-2 rounded-xl p-3  items-center justify-between'>
                    <img className='h-10' src="frontend\src\assests\uber bike.webp" alt='uber car' />
                    <div className='-ml-2 w-1/2 '>
                        <h4 className='font-medium text-base'>Motto <i className="ri-user-fill"></i><span>1</span></h4>
                        <h5 className='font-medium text-sm'>3 mins away</h5>
                        <p className='font-normal text-xs text-grey-600'>Affortable, motorcycle rides</p>
                    </div>
                    <h2 className='text-lg font-semibold'>$7.88</h2>
                </div>

                <div onClick={()=>{
                    props.setConfirmRidePanel(true)
                }} className='flex w-full border-2 active:border-black mb-2 rounded-xl p-3  items-center justify-between'>
                    <img className='h-10' src="frontend\src\assests\uber auto.png" alt='uber car' />
                    <div className='-ml-2 w-1/2 '>
                        <h4 className='font-medium text-base'>Uber Auto<i className="ri-user-fill"></i><span>3</span></h4>
                        <h5 className='font-medium text-sm'>1 mins away</h5>
                        <p className='font-normal text-xs text-grey-600'>Affortable, Auto rides</p>
                    </div>
                    <h2 className='text-lg font-semibold'>$12.88</h2>
                </div>
        </div>
    )
}

export default VehiclePanel