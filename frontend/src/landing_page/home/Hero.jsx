import React from 'react';
function Hero() {
    return ( 
        <div class="container mt-5 p-5">
            <div class="row text-center">
                <img src="media/landing.png" alt="hero image" class="mb-5" ></img>
                <h1 class="mt-5">Invest in everything</h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button class="p-2 btn btn-primary fs-5 mt-4 mb-5" style={{width:"20%",margin:" 0 auto"}}>Sign up for free</button>
            </div>
        </div>
     );
}

export default Hero;