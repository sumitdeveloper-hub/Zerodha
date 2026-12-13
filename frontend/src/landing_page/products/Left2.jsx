import React from 'react';
function Left2() {
    return ( 
        <div className="container   p-5">
            <div className="row">
                <div className="col-8">
                    <img width="80%" src="media/coin.png"></img>
                </div>
                <div className="col-4 p-3 fs-5 text-muted">
                    <h1>Coin</h1>
                    <p>Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices.
                        <br/>
                        <br/>
                        <div className="row">
                            <div className="col">
                                <a href="#" style={{textDecoration:"none"}}>coin <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                            <div className="col">
                                 
                            </div>
                        </div>

                        <div className="row mt-5">
                            <div className="col">
                                <a href="#" style={{textDecoration:"none"}}>
                                    <img src="media/googlePlayBadge.svg"></img>
                                    </a>
                            </div>
                            <div className="col">
                                 <a href="#" style={{width:"100%"}}>
                                    <img src="media/appstoreBadge.svg"></img>
                                    </a>
                            </div>
                        </div>
                    </p>
                </div>
            </div>
        </div>
     );
}

export default Left2;