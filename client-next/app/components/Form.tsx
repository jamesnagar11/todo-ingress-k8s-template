'use client'
import React, { useEffect, useState } from 'react'
import { createUser } from '../utils';

const Form = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleClick = async() => {
        if(name != '' && email != '') {
            try {
                await createUser(name, email);
                setName('');
                setEmail('');
            } catch (error) {
                console.log(error);
                
            }
        }
    }

  return (
    <div className='flex flex-col gap-6'>
        <div className='flex gap-4 items-center'>
            <div>
                <div >Name</div>
                <input className='p-3 rounded-xl bg-white text-xl text-black' type="text" value={name} onChange={(e) => {
                    setName(e.target.value);
                }} />
            </div>
            <div>
                <div >Email</div>
                <input className='p-3 rounded-xl bg-white text-xl text-black'  type="text" value={email} onChange={(e) => {
                    setEmail(e.target.value);
                }} />
            </div>
        </div>
        <div className='flex items-center justify-center hover:cursor-pointer'>
            <button className='p-4 rounded-2xl bg-green-400 w-20 hover:cursor-pointer' onClick={handleClick}>Add</button>
        </div>
    </div>
  )
}

export { Form }