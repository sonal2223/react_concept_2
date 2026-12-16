
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AxiosCrud = () => {

    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [editId, setEditId] = useState(null);

    const API = "http://localhost:5001/users";

    // GET - Fetch Users
    const fetchUsers = async () => {
        try {
            const res = await axios.get(API);
            setUsers(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Clear Form
    const clearForm = () => {
        setName("");
        setEmail("");
        setEditId(null);
    };

    // POST - Add User
    const handleAdd = async () => {
        if (!name.trim() || !email.trim())
            return alert("Please Enter all fields");

        try {
            await axios.post(API, {
                name: name.trim(),
                email: email.trim()
            });

            alert("User Added Successfully");
            clearForm();
            fetchUsers();
        } catch (err) {
            console.log(err);
        }
    };

   
    // PUT - Update Complete User
    const handleUpdate = async () => {
        if (!name.trim() || !email.trim())
            return alert("Please Enter all fields");

        try {
            await axios.put(`${API}/${editId}`, {
                name: name.trim(),
                email: email.trim()
            });

            alert("User Updated Successfully");
            clearForm();
            fetchUsers();
        } catch (err) {
            console.log(err);
        }
    };

    // PATCH - Update Only Name
    const handlePatch = async () => {
        if (!name.trim())
            return alert("Please Enter Name");

        try {
            await axios.patch(`${API}/${editId}`, {
                name: name.trim()
            });

            alert("Name Updated Successfully");
            clearForm();
            fetchUsers();
        } catch (err) {
            console.log(err);
        }
    };

    // DELETE - Remove User
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete?"))
            return;

        try {
            await axios.delete(`${API}/${id}`);
            alert("User Deleted Successfully");
            fetchUsers();
        } catch (err) {
            console.log( "Error deleting users:",err);
        }
    };

    //Edit
     const handleEdit = (u) => {
        setName(u.name);
        setEmail(u.email);
        setEditId(u.id);
    };

    return (
        <div className='container mt-4'>

            <h3>CRUD App Using Axios + JSON Server</h3>
            <hr />

            <div className="card p-3">

                <h4>{editId ? "Edit User" : "Add New User"}</h4>

                <label className='form-label'>Enter Name</label>
                <input
                    type='text'
                    className='form-control mb-3'
                    placeholder='Enter Name'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label className='form-label'>Enter Email</label>
                <input
                    type='email'
                    className='form-control mb-3'
                    placeholder='Enter Email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {editId ? (
                    <>
                        <button className='btn btn-primary m-1'
                            onClick={handleUpdate}>
                            Update User (PUT)
                        </button>

                        <button className='btn btn-danger m-1'
                            onClick={handlePatch}>
                            Update Name (PATCH)
                        </button>

                        <button className='btn btn-warning m-1'
                            onClick={clearForm}>
                            Clear Form
                        </button>
                    </>
                ) : (
                    <button className='btn btn-primary'
                        onClick={handleAdd}>
                        Add User (POST)
                    </button>
                )}

            </div>

            <hr />

            <h2 className='text-center mb-4'>
                Axios CRUD Operations
            </h2>

            <table className='table table-bordered table-striped table-primary'>

                <thead className='table-dark'>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {users.length > 0 ? (
                        users.map((u) => (
                            <tr key={u.id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>

                                <td>
                                    <button
                                        className='btn btn-sm btn-primary m-2'
                                        onClick={() => handleEdit(u)}>
                                        Edit
                                    </button>

                                    <button
                                        className='btn btn-sm btn-danger m-2'
                                        onClick={() => handleDelete(u.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" className='text-center'>
                                No users or records found
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
};

export default AxiosCrud;
