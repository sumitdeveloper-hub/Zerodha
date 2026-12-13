import React from 'react';
function Left3() {
    return ( 
        <div className="container  p-5">
            <div className="row">
                <div className="col-2"></div>
                <div className="col-6 p-2">
                    <img width="60%" src="media/varsity.png"></img>
                </div>
                <div className="col-4 p-3 fs-5 text-muted">
                    <h1>Varsity mobile</h1>
                    <p>An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.
                        <br/>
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

export default Left3;