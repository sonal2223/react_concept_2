import React from 'react'

const ProfileProps = ({ username }) => {
  return (
    <div>
      <h1>Profile Props Component</h1>
      <h3>Welcome, {username}</h3>
    </div>
  )
}

export default ProfileProps