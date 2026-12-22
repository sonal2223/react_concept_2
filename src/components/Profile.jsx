import React, { useContext } from 'react'
import { UserContext } from '../context/UserContext'

const Profile = () => {
    const username = useContext(UserContext);
  return (
    <div>
       <h1>Profile Component</h1>
       <h3>Welcome, {username}</h3>
       
    </div>
  )
}

export default Profile