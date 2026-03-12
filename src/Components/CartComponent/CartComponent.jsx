import React from 'react';

const CartComponent = ({ eachCart, removeCart }) => {
    return (
        <div style={{
            maxWidth: "280px",
            textAlign: "center",
            border: "2px solid tomato",
            borderRadius: "12px",
        }}>
            <div style={{
                height: "280px",
                padding: "4px",
                margin: "0 auto"
            }}>
                <img style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "12px"
                }} src={eachCart.img} alt="" />
            </div>
            <hr />
            <h5>Name : {eachCart.name}</h5>
            <p>Price : {eachCart.price}</p>
            <p>Remaining : {eachCart.stock}</p>
            <button onClick={() => removeCart(eachCart.id)}>Remove From Cart</button>
        </div>
    );
};

export default CartComponent;