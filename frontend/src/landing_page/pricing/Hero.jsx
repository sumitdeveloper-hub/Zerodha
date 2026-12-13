import React from 'react';
function Hero() {
    return ( 
        <div className="container mb-5">
            <br/>
            <br/>
            <br/>
            <div className="row text-center text-muted mt-5">
                <h1 class="fs-2">Charges</h1>
                <p class="fs-4">List of all charges and taxes</p>
            </div>
            <br/>
            <br/>
            <br/>
            <div className="row text-center text-muted mt-5">
                <div className="col-4">
                    <img width="80%" src="media/pricing0.svg"></img>
                    <br/>
                    <br/>
                    <h1>Free equity delivery</h1>
                    <br/>
                    <p>All equity delivery investments (NSE, BSE),<br/> are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col-4">
                     <img width="80%" src="media/intradayTrades.svg"></img>
                    <br/>
                    <br/>
                    <h1>Free equity delivery</h1>
                    <br/>
                    <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col-4">
                     <img width="80%" src="media/pricing0.svg"></img>
                    <br/>
                    <br/>
                    <h1>Free equity delivery</h1>
                    <br/>
                    <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
     );
}

export default Hero;