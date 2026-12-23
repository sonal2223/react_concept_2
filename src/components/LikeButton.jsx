import React, { useState, useCallback } from 'react';

const Wishlist = () => {

    const [wishlist, setWishlist] = useState([]);

    const products = [
        { id: 1, name: "Laptop", price: 55000 },
        { id: 2, name: "Mobile", price: 25000 },
        { id: 3, name: "Headphones", price: 2000 },
        { id: 4, name: "Smart Watch", price: 3500 }
    ];

    const addToWishlist = useCallback((product) => {
        setWishlist(prev => {
            if (prev.some(item => item.id === product.id)) {
                return prev;
            }
            return [...prev, product];
        });
    }, []);

    const removeFromWishlist = useCallback((id) => {
        setWishlist(prev => prev.filter(item => item.id !== id));
    }, []);

    return (
        <div className="container mt-5">

            <h2 className="text-center mb-4">Shopping Store</h2>

            <h5 className="text-center mb-4">
                Wishlist Items: {wishlist.length}
            </h5>

            <h4>Available Products</h4>

            <div className="row">
                {products.map(product => (
                    <div className="col-md-3 mb-3" key={product.id}>
                        <div className="card p-3 shadow-sm">

                            <h5>{product.name}</h5>
                            <p>Price: Rs. {product.price}</p>

                            <button
                                className="btn btn-primary"
                                onClick={() => addToWishlist(product)}
                                disabled={wishlist.some(item => item.id === product.id)}
                            >
                                {wishlist.some(item => item.id === product.id)
                                    ? "Added"
                                    : "Add to Wishlist"}
                            </button>

                        </div>
                    </div>
                ))}
            </div>

            <hr />

            <h4 className="mb-3">My Wishlist</h4>

            {wishlist.length === 0 ? (
                <p>No products added to wishlist.</p>
            ) : (
                wishlist.map(item => (
                    <div className="card p-3 mb-2" key={item.id}>
                        <h5>{item.name}</h5>
                        <p>Price: Rs. {item.price}</p>

                        <button
                            className="btn btn-danger"
                            onClick={() => removeFromWishlist(item.id)}
                        >
                            Remove
                        </button>
                    </div>
                ))
            )}

        </div>
    );
};

export default Wishlist;