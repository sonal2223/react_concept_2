import React, { useMemo, useState } from 'react'
//usememo -is react hook used to memorise(remember) the result calculation, react does not need to recalculate it on every render 
//syntax : 
//const memorizevalue = usememo(()=>{
    //return calculation;
    //}, [dependencies]);

const UseMemoExample = () => {
    const [price, setPrice] =useState(100);
    const [quality, setQuality] =useState(2);
    const[count,setCount]=useState(0);

    const total =useMemo(()=>{
        console.log("calculating total...");
        return price * quality;
    }, [price,quality]);
  return (
    <div>
        <div className="container">
            <div className="row">
                <div className="col-md-6">
                    <h2>Product Details</h2>
                    <h3>Price : {price}</h3>
                    <h3>Quantity : {quality}</h3>
                    <h1>Total:{total}</h1>
                    <button className='btn btn-primary' onClick={()=>setPrice(price + 10)}>
                        Increase button
                    </button>
                    <button className='btn btn-warning' onClick={()=>setQuality(quality + 1)}>
                        Increase Quality
                    </button>

                    <h3>Counter:{count}</h3>
                    <button onClick={() =>setCount(count + 1)}>
                            Increase Count
                    </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default UseMemoExample