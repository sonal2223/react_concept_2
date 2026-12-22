import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductList = () => {

    const { addToCart } = useContext(CartContext);

    const products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mobile", price: 20000 },
        { id: 3, name: "Headphones", price: 2000 }
    ];

    return (
        <div>
            <h2>Product List</h2>

            {products.map((p) => (
                <div key={p.id}>
                    <h3>{p.name}</h3>
                    <p>Price: ₹{p.price}</p>

                    <button className='btn btn-primary' onClick={() => addToCart(p)}>
                        Add To Cart
                    </button>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default ProductList;