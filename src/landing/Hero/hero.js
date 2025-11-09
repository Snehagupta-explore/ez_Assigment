import React from "react";
import { Link } from "react-router-dom";
import "./hero.css"

import Vector from "./assets/Vector.png"
import image from "./assets/image.png"

function Hero() {
    return (
        <>

            <div className="navbars">
                <Link to="/services" className="nav">Services</Link>
                <Link to="/" className="nav">Their Stories</Link>

                <Link to="/team" className="nav">Our Stories</Link>
                <Link to="/varnan" className="nav">varnan</Link>
                <Link to="/contact" className="nav"><button>contact</button></Link>
                <img src={Vector} alt="menu" style={{ height: "15px" }} />

            </div>

            <div className="grid-containers">
                <div>

                    <div id="mandala"></div>
                    <img src={image} alt="logo" id="mandalaLogo" />
                </div>

                <div>
                    <h1 id="varnanHead">Varnan is where stories find their voice and form</h1>
                    <h3 id="varnaFilms">Films . Brands . Art</h3>
                    <p id="para">Since 2009, V’ve been telling stories - stories of people, their journeys, and the places that shape them.
                        Some begin in polished boardrooms, others in humble village squares. But every story starts the same way - by listening with intention. V believes it takes trust, patience, and an eye for the unseen to capture what truly matters.
                        V doesn’t just tell stories - V honors them.</p>
                </div>
                <div></div>
            </div>

        </>
    );
}

export default Hero;
