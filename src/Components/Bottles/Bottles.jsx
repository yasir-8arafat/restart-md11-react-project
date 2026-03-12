import React, { use, useEffect, useState } from 'react';
import BottleComponent from './BottleComponent';
import { addData, getData, remveItem } from '../../utilities/localStorage';
import CartComponent from '../CartComponent/CartComponent';
import './bottle.css';

const Bottles = ({ bottlesPromise }) => {
    const convertBottlesPromise = use(bottlesPromise);
    // console.log(convertBottlesPromise);
    const [cart, setCart] = useState([]);
    // console.log(cart);
    const handleCart = (clickedBtlData) => {
        // console.log(clickedBtlData)
        const updateCart = [...cart, clickedBtlData];
        setCart(updateCart);
        addData(clickedBtlData.id)
    }
    const removeCart = (rmvId) => {
        setCart(cart.filter(eachElement => eachElement.id !== rmvId));
        remveItem(rmvId);
    }
    // const getStoreData = getData();
    // let matchedArray = [];
    // for (let id of getStoreData) {
    //     const matchBotle = convertBottlesPromise.find(btl => btl.id === id);
    //     matchedArray.push(matchBotle);
    // }
    // setCart(matchedArray);

    useEffect(() => {
        const getStoreData = getData();
        let matchedArray = [];
        for (let id of getStoreData) {
            const matchBotle = convertBottlesPromise.find(btl => btl.id === id);
            if (matchBotle) {
                matchedArray.push(matchBotle);
            }
        }
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCart(matchedArray);
    }, [convertBottlesPromise])

    return (
        <div>
            <h4>Total Number Of Bottles : {convertBottlesPromise.length}</h4>
            <h5>Total Cart Product : {cart.length}</h5>
            <div className="cart-container">
                {
                    cart.map((eachCart, i) => <CartComponent key={i} eachCart={eachCart} removeCart={removeCart}></CartComponent>)
                }
            </div>
            <div style={{
                border: "2px solid aqua",
                padding: "16px",
                borderRadius: "12px",
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: "20px",
                placeItems: "center"
            }}>
                {
                    convertBottlesPromise.map(eachBottle => <BottleComponent key={eachBottle.id} eachBottle={eachBottle} handleCart={handleCart} removeCart={removeCart}></BottleComponent>)
                }
            </div>
        </div>
    );
};

export default Bottles;