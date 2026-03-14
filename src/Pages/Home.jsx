import React from "react";

function Home(){
    return(
        <div className="home">

            <h1>Welcome to Food Factory 🍔</h1>
            <p>Your favourite food delivered fast</p>

            <div className="food-list">

                <div className="food-card">
                    <h3>Pizza 🍕</h3>
                    <p>Price: ₹299</p>
                    <button>Order Now</button>
                </div>

                <div className="food-card">
                    <h3>Burger 🍔</h3>
                    <p>Price: ₹199</p>
                    <button>Order Now</button>
                </div>

                <div className="food-card">
                    <h3>Fried Rice 🍜</h3>
                    <p>Price: ₹179</p>
                    <button>Order Now</button>
                </div>

            </div>

        </div>
    )
}

export default Home;