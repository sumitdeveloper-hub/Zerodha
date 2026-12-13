import React from 'react';
function Stats() {
    return ( 
       <div className="container mt-5">
        <div className="row">
            <div className="col-6 p-5">
                <h1 class="mb-5">Trust with confidence</h1>
                <h3>Customer-first always</h3>
                <p class="mb-5">That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.

                </p>
                <h3 >No spam or gimmicks</h3>
                <p class="mb-5">No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.<a href="/actions">Our philosophies.</a></p>
                <h3>The Zerodha universe</h3>
                <p class="mb-5">Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                <h3 >Do better with money</h3>
                <p class="mb-5">With initiatives like <a href="/actions">Nudge</a> and <a href="/actions">Kill Switch</a> we don't just facilitate transactions, but actively help you do better with your money.</p>

            </div>
            <div className="col-6 p-5">
                <img src="media/ecosystem.png" width="100%"></img>
                <div class="text-center">
                    <a href="" class="mx-5" style={{textDecoration:"none"}}>Explore our products<i class="fa-solid fa-arrow-right"></i></a>
                    <a href="" style={{textDecoration:"none"}}>Try kite demo<i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
       </div>
     );
}

export default Stats;