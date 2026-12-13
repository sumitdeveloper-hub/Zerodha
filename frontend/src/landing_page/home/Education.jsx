import React from 'react';

function Education() {
    return ( 
       <div class="container mt-5 mb-5">
        <div class="row ">
            <div class="col-6">
                <img width="80%" src="media/education.svg"></img>
            </div>
            <div class="col-6">
                <h1 class="mb-5">Free and open market education</h1>
                <p >Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                <a href="" style={{textDecoration:"none"}}>varsity<i class="fa-solid fa-arrow-right"></i></a>
                <p class="mb-3 mt-5">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                <a href="" style={{textDecoration:"none"}}>TradingQ&A<i class="fa-solid fa-arrow-right"></i></a>
            </div>
        </div>
       </div>
     );
}

export default Education;