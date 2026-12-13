import React from 'react';

function Awards() {
    return ( 
       <div class="container mt-5 mb-5">
        <div class="row">
            <div class="col-6 p-5">
                <img src="media/largestBroker.svg" width="400px"></img>
            </div>
            <div class="col-6 p-4">
                <h1 class="fs-2">Largest Stock broker in india</h1>
                <p>2+ millions zerodha clients contribute to over 15% fo all retail order volume in Indiadaily
                    by trading and investing in it.
                </p>
                <div class="row mt-3 fs-10">
                    <div className="col-6">
                        <ul>
                            <li>Futures and option</li>
                            <li>Community derivatives</li>
                            <li>Currency derivatives</li>
                        </ul>
                    </div>
                    <div className="col-6">
                         <ul>
                            <li>Stocks and IPO's</li>
                            <li>Direct mutual funds</li>
                            <li>Bonds and govt security</li>
                        </ul>
                        
                    </div>
                    <img src="media/pressLogos.png" width="90%"></img>
                </div>
            </div>
        </div>
       </div>
     );
}

export default Awards;