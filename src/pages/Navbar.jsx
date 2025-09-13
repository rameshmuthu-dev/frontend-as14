import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const Navbar = () => {
    const [username, setUsername]= useState("");

    const navigate = useNavigate();
    const handleLogout =() =>{
        localStorage.removeItem("token");
        navigate("/")
        
    }
    useEffect(()=>{
        const token = localStorage.getItem("token");
        try{
            const decoded =jwtDecode(token);
            setUsername(decoded.username);
           

        } catch (err){
            console.error(err);
        }
    },[]);
  return (
    <div>
        <nav className='flex items-center justify-between p-4 bg-amber-300 text-white'>
            <h1 className='font bold text-xl'>Welcome {username}</h1>
            <div>
                <button onClick={handleLogout} className='border border-red-600 bg-red-400 px-4 py-1 rounded-md text-white cursor-pointer hover:bg-red-800 hover:rounded-2xl'>Logout</button>
            </div>
        </nav>

    </div>
  )
}

export default Navbar
