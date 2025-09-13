import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { baseUrl } from '../api'
import {jwtDecode} from "jwt-decode";

const Login = () => {
    const[form, setForm] = useState({
        email:"",
        password:""
    })
    const handleChange =(e)=> {
        setForm({...form, [e.target.name]:e.target.value})
    }
    const navigate = useNavigate();
    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
          console.log("Sending request to:", `${baseUrl}/login`)
            const response = await axios.post(`${baseUrl}/login`,form);
            localStorage.setItem("token", response.data.token);
            //role based navigation 
            const decoded = jwtDecode(response.data.token);
            if(decoded.role === "student"){
              navigate("/home");

            } else if (decoded.role === "librarian"){
              navigate("/dashboard");
            }

        } catch (err){
          console.error(err.message)

        }
    }
  return (
    <div className=' p-6 max-w-sm mx-auto '>
      <h1 className='text-xl font-bold mb-4 text-center'>Login</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <input name='email' onChange={handleChange} className='border-blue-200 border-2 p-1 w-full rounded-md ' type="email" />

        <input name='password' onChange={handleChange} className='border-blue-200 border-2 p-1 w-full rounded-md' type="password"
        autoComplete='current password' />

        <button type='submit' className='bg-blue-500 text-white font-semibold w-full p-1 rounded-md cursor-pointer'> Login</button>

      </form>
      <p className='mt-4 font-semibold text-sm'>Don't have an account ? <Link className='text-blue-500 text-sm' to={"/register"}>Register</Link></p>
    </div>
  )
}

export default Login
