import React from 'react';
function Team() {
    return ( 
        <div className="container mt-5">
            <div className="row mb-5 mt-5">
                <div className="col text-center">
                    <h1>People</h1>

                </div>
            </div>
            <div className="row mt-5 mb-5">
                <div className="col-2"></div>
                <div className="col-4 p-5 text-center text-muted">
                    <img src="media/nithinKamath.jpg" style={{width:"100%",borderRadius:"50%"}}></img>
                    <h3 class="mt-4 fs-5">Nithin kamath</h3>
                    <p>Founder, CEO</p>
                </div>
                <div className="col p-5 text-muted fs-6">
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                    <br/>
                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                    <br/>
                    <p>Playing basketball is his zen.</p>
                    <br/>
                    <p>Connect on <a href="#">Homepage </a>/ <a href="#">TradingQnA</a> / <a href="#">Twitter</a></p>
                </div>
            </div>
        </div>
     );
}

export default Team;
