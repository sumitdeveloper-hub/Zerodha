import React from 'react';
function RightImage() {
    return ( 
        <div className="container">
            <div className="row">
                <div className="col-4 p-5 text-muted">
                    <br/>
                    <br/>
                    <br/>
                    <br/>
                    <br/>
                    <br/>
                    <br/>
                    <br/>
                    <br/>
                    <br/>
                    <h1 class="fs-3">Console</h1>
                    <p class="fs-5">The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.</p>
                    
                     <a href="#" style={{textDecoration:"none"}}>Try demo <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className="col-8 p-5">
                    <img style={{width:"100%"}} src="media/console.png"></img>
                </div>
            </div>
        </div>
     );
}

export default RightImage;