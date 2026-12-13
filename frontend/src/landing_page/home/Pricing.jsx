import React from 'react';
function Pricing() {
    return ( 
        <div className="container mt-5 mb-5">
            <div className="row">
                <div className="col-4 p-2">
                    <h1 class="mb-4">Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href="" style={{textDecoration:"none"}}>see pricing<i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className="col-2"></div>
                <div className="col-2 text-center">
                    <img src="media/pricing-eq.svg"></img>
                    <p>Free account opening</p>
                </div>
                <div className="col-2 text-center">
                    <img src="media/pricing-eq.svg"></img>
                    <p>Free equity delivery
                        and direct mutual funds</p>
                </div>
                <div className="col-2 text-center">
                    <img src="media/intradayTrades.svg"></img>
                    <p>Intraday and F&O</p>
                </div>
            </div>
        </div>
     );
}

export default Pricing;