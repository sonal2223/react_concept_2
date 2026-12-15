
import React, { useEffect, useState } from 'react';
import axios from 'axios';

// Axios is a JavaScript library used to make HTTP requests
// from frontend to backend server.

// HTTP Methods:
// GET     - Read data
// POST    - Send or insert data
// PUT     - Update complete records
// PATCH   - Update partial records
// DELETE  - Delete records

const AxiosExample = () => {

    const [users, setUsers] = useState([]);
     const [post, setPosts] = useState([]);


    // Fetch API data using Axios
    useEffect(() => {

        axios.get("http://localhost:5001/")

            .then((response) => {
                setUsers(response.data);
            })

            .catch((error) => {
                console.log("Error fetching users:", error);
            });



            //post
        axios.get("https://jsonplaceholder.typicode.com/posts")
            .then((response) => {
                setPosts(response.data);
            })
            .catch((error) => {
                console.log("Error fetching posts:", error);
            });


    }, []);

    return (
        <div className="container mt-4">

            <h2>List of Users</h2>

            <div className="row">
                {users.map(user => (
                    <div className="col-md-4 mb-3" key={user.id}>
                        <div className="card p-3">
                            <h4>{user.name}</h4>
                            <p>{user.email}</p>
                            {/* <p>{user.phone}</p> */}
                        </div>
                    </div>
                ))}
            </div>

            <hr />

            <h2>List of Posts</h2>

            <div className="row">
                {post.map(post => (
                    <div className="col-md-6 mb-3" key={post.id}>
                        <div className="card p-3">
                            <h5>{post.title}</h5>
                            <p>User ID: {post.userId}</p>
                            <p>{post.body}</p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};
export default AxiosExample;
