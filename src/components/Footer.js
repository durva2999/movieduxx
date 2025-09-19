import React from "react";
import '../styles.css';

export default function footer(){

    const currentyear = new Date().getFullYear();

    return(
        <footer className='footer'>
        <p className='footer-text'>
        ©{currentyear} moviedux , All rights reserved.
        </p>
        </footer>
    );
}