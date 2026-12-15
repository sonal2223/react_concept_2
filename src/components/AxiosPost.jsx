import React, { useState } from 'react';
import axios from 'axios';

const AxiosPost = () => {
    const [name, setName] =useState("");
    const handleSubmit =async() =>{
        try{
            const res = await axios.post("https://jsonplaceholder.typicode.com/users",{
                name:name,
            })
            console.log("User Created", res.data);
        } catch (err){
            console.log("Error", err)
        }
    };
  return (
    <div>
        <div className="container">
            <div className="row">
                <input
                type='text'
                placeholder='Enter Name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                />
                <button className='btn btn-primary' onClick={handleSubmit}>Create User</button>
            </div>
        </div>
    </div>
  )
}

export default AxiosPost