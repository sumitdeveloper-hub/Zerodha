import React from 'react';
function LeftImage() {
    return ( 
        <div className="container mt-5  border-top p-5">
            <div className="row">
                <div className="col-8">
                    <img width="80%" src="media/kite.png"></img>
                </div>
                <div className="col-4 p-3 fs-5 text-muted">
                    <h1>Kite</h1>
                    <p>Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.
                        <br/>
                        <br/>
                        <div className="row">
                            <div className="col">
                                <a href="#" style={{textDecoration:"none"}}>Try demo <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                            <div className="col">
                                 <a href="#" style={{textDecoration:"none"}}>Learn more <i class="fa-solid fa-arrow-right"></i></a>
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

export default LeftImage;