import React, { useEffect, useState } from 'react'

const SessionDemo = () => {
    const [name, setName] = useState("");

    // Get saved name
    useEffect(() => {
        const savedName = sessionStorage.getItem("student");
        if (savedName) {
            setName(savedName);
        }
    }, []);

    // Save name
    const saveName = () => {
        if (!name.trim())
            return alert("Enter valid student name");

        sessionStorage.setItem("student", name);
        alert("Saved in Session Storage");
    };

    // Clear name
    const clearName = () => {
        sessionStorage.removeItem("student");
        setName("");
    };

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-4">
                    <input
                        className="form-control"
                        placeholder="Enter Student Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <button onClick={saveName} className="btn btn-success m-2">
                        Save
                    </button>

                    <button onClick={clearName} className="btn btn-danger m-2">
                        Clear
                    </button>

                    <hr />

                    <h3 className="mt-4">Student Name: {name}</h3>

                    <p>Refresh page - Data stays</p>
                    <p>Close Tab - Data deleted</p>
                </div>
            </div>
        </div>
    )
}

export default SessionDemo