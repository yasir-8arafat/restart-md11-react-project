// import { useState } from "react";

const BottleComponent = ({ eachBottle, handleCart }) => {

    // const [isAdded, setAdded] = useState(false)
    // const [isAdded, setAdded] = useState(false)

    // const addOrRmvCart = () => {
    //     setAdded(!isAdded);
    //     if (isAdded) {
    //         removeCart(eachBottle)
    //     }
    //     else {
    //         handleCart(eachBottle);
    //     }
    // }

    return (
        <div style={{
            maxWidth: "300px",
            textAlign: "center",
            border: "2px solid tomato",
            borderRadius: "12px",
        }}>
            <div style={{
                height: "350px",
                padding: "4px",
                margin: "0 auto"
            }}>
                <img style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "12px"
                }} src={eachBottle.img} alt="" />
            </div>
            <hr />
            <h5>Name : {eachBottle.name}</h5>
            <p>Price : {eachBottle.price}</p>
            <p>Remaining : {eachBottle.stock}</p>
            <button onClick={() => handleCart(eachBottle)}>Add To Cart</button>
            {/* <button onClick={() => removeCart(eachBottle)}>Remove From Cart</button> */}
            {/* <button onClick={addOrRmvCart}>{
                isAdded ? "Remove Cart" : "Buy Now"
            }</button> */}
        </div>
    );
};

export default BottleComponent;