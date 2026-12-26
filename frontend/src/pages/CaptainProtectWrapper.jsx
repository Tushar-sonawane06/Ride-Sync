import React, {useContext, useEffect} from "react";
import { CaptainDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const CaptainProtectedWrapper = ({children}) => {
    const token = localStorage.getItem('token');
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true)
    const {captain, setCaptain} = useContext(CaptainDataContext)

    useEffect(()=>{
        if (!token) {
            navigate('/captain-login')
        }
    },[token]) 

    axios.get(`${import.meta.env.VITE_BASE_URL}/captains/profile`,{
            headers:{
                Authorization: `Bearer ${token}`
            }
    }).then((response)=>{
        if(response.status===200){
            setCaptain(response.data.captain)
            setIsLoading(false)
        }
    }).catch((error)=>{
        console.log(error)
        localStorage.removeItem('token')
        navigate('/captain-login')
    }) 

    if(isLoading){
        return(
            <div>
                Loading...  
            </div>
        )
    }
    
    return (
        <>
            {children}
        </>
    )
}

export default CaptainProtectedWrapper;    