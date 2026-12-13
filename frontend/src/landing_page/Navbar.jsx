import React from 'react';
import {Link} from 'react-router-dom';
function Navbar() {
    return (
        <div class="container mb-5">
            <nav class="navbar navbar-expand-lg bg-white fixed-top p-2 border-bottom mb-5">
                <div class="container p-2">
                    <Link class="navbar-brand" to="/">
                        <img src="media/logo.svg" style={{width:"25%"}} alt="logo"></img>
                    </Link>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">         
                        
                             <ul class="navbar-nav ms-auto mb-2 mb-lg-0 fs-7">
                            <li class="nav-item">
                                <Link class="nav-link"  to="/signUp">SignUp</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link" to="/about" >About</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link" to="/products">Products</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link pricing" to="/pricing">Pricing</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link support" to="/support">Support</Link>
                            </li>
                        </ul>
                       
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;