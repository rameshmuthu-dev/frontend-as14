import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import axios from 'axios';
import { baseUrl } from '../api';

const Home = () => {
    const [books,setBooks]=useState([]);
    const fetchBooks = async ()=>{
        try{
            const token = localStorage.getItem('token');
            const response = await axios.get(`${baseUrl}/books`,{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });
            setBooks(response.data);
        }catch(err){
            console.error(err);
        }
    }
    useEffect(()=>{
        fetchBooks();
    })
  return (
    <div>
      <Navbar />
      <div className='p-4'>
        <div className='grid gap-4 grid-cols-1 md:grid-cols-3'>
            {
                books.map(data=>(
                    <div className='bg-amber-100 p-5  rounded-md ' key={data._id}>
                          <h1 className='text-white text-xl font-bold text-center'>{data.bookTitle}</h1>
                          
                          <h2 className='text-white text-lg font-semibold'>{data.bookAuthor}</h2>
                          <h2 className='text-center'>{data.bookPage}</h2>
                          <div className='pt-2'>
                            <p>{data.bookDescription}</p>
                            <p>{data.bookReview}</p>
                          </div>
                         <div className='pt-2 pb-3 text-center'>
                             <span className='bg-amber-300 p-1 rounded-2xl '>{data.bookPrice}</span>
                         </div>

                         <button className='bg-amber-500 p-2 rounded-md text-white w-full font-bold'>Buy Now</button>
                         
                    </div>
                ))
            }

        </div>

      </div>

    </div>
  )
}

export default Home
