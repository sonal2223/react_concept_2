
import React, { useState } from 'react';

const CookieDemo = () => {

    const [name, setName] = useState("");
    const [result, setResult] = useState("");

    // CREATE COOKIE
    const saveCookie = () => {
        if (!name.trim()) {
            alert("Please enter username");
            return;
        }

        document.cookie =
            `username=${encodeURIComponent(name)}; max-age=3600; path=/`;

        alert("Cookie Saved Successfully");
    };

    // READ COOKIE
    const getCookie = () => {

        const cookie = document.cookie
            .split("; ")
            .find(c => c.startsWith("username="));

        if (cookie) {
            const value = decodeURIComponent(
                cookie.substring("username=".length)
            );

            setResult(value);
        } else {
            setResult("Cookie Not Found");
        }
    };

    // UPDATE COOKIE
    const updateCookie = () => {
        if (!name.trim()) {
            alert("Please enter new username");
            return;
        }

        document.cookie =
            `username=${encodeURIComponent(name)}; max-age=3600; path=/`;

        alert("Cookie Updated Successfully");
        setResult("");
    };

    // DELETE COOKIE
    const deleteCookie = () => {

        document.cookie =
            "username=; max-age=0; path=/";

        setResult("");
        alert("Cookie Deleted Successfully");
    };

    return (
        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2 className="text-center text-primary mb-4">
                    React Cookies CRUD
                </h2>

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter Username"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <button
                    className="btn btn-success mb-2"
                    onClick={saveCookie}>
                    Save Cookie
                </button>

                <button
                    className="btn btn-primary mb-2"
                    onClick={getCookie}>
                    Get Cookie
                </button>

                <button
                    className="btn btn-warning mb-2"
                    onClick={updateCookie}>
                    Update Cookie
                </button>

                <button
                    className="btn btn-danger mb-2"
                    onClick={deleteCookie}>
                    Delete Cookie
                </button>

                <h5 className="text-center mt-3">
                    Cookie Value: {result}
                </h5>

            </div>

        </div>
    );
};

export default CookieDemo;
