import "./Contact.css"
import React from "react";
import { useState } from "react";
import axios from "axios";
import image1 from "./assets/image1.png";
import Menu from "./assets/Menu.png";
import footerLeft from "./assets/FooterVector.png";
import footerRight from "./assets/FooterVector(1).png";
import { useNavigate } from "react-router-dom"

const apiUrl = "https://vernanbackend.ezlab.in/api/contact-us/"

function Contact() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phn, setPhn] = useState("");
    const [messg, setMessg] = useState("");
    const [popUp, setPopup] = useState(false);
    const dis = name && email && phn && messg;
    const onSubmit = async (e) => {
        e.preventDefault();
        console.log("done");
        try {
            const userBody = {
                name: name,
                email: email,
                phone: phn,
                message: messg
            }
            const res = await axios.post(apiUrl, userBody);
            console.log(res.data);
            setName("");
            setEmail("");
            setPhn("");
            setMessg("");
            setPopup(true)
        }
        catch (e) {
            console.log(e);
        }
    }

    return (
        <>
            <div className="navbar">
                <img src={image1} alt="logo" id="logo" onClick={() => navigate("/")} />
                <img src={Menu} alt="menu" id="logo" />
            </div>

            <div className="grid-container">
                <div id="content">
                    <p>
                        Whether you have an idea, a question, or simply want to explore how we can work together, we’re just a message away. Let’s catch up over coffee. Great stories always begin with a good conversation
                    </p>
                </div>

                <div className="forms">
                    <div>
                        <h3 id="head">Join the Story</h3>
                        <p id="sub-head">Ready to bring your vision to life? Let’s talk.</p>
                    </div>

                    <form>
                        <input
                            type="text"
                            placeholder="your name"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <br></br><br></br>

                        <input
                            type="email"
                            placeholder="your email"
                            className="input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <br></br><br></br>

                        <input
                            type="tel"
                            placeholder="phone"
                            className="input"
                            value={phn}
                            maxLength="10"
                            onChange={(e) => setPhn(e.target.value.replace(/[^0-9]/g, ""))}
                        />
                        <br></br><br></br>

                        <textarea
                            type="text"
                            placeholder="your message"
                            className="input"
                            style={{ height: "80px", width: "400px" }}
                            value={messg}
                            onChange={(e) => setMessg(e.target.value)}
                        ></textarea>
                        <br></br>

                        <button id="submit" onClick={onSubmit} disabled={!dis}>Submit</button>
                    </form>
                    <br></br>

                    <a href="vernita@varnanfilms.co.in" className="details" id="mail">vernita@varnanfilms.co.in</a>
                    &nbsp; &nbsp;
                    <a href="/" className="details" id="phn">+91 98736 84567</a>
                </div>

                <div></div>
            </div>

            <div>
                <img src={footerRight} alt="footer right" id="footer-right" />
            </div>

            <div>
                <img src={footerLeft} alt="footer left" id="footer-left" />
            </div>

            {popUp && (
                <div className="overlay">
                    <div className="popUp">

                        <h1>Submitted Successfully</h1>

                        <button onClick={() => setPopup(false)} >OK</button>
                    </div>
                </div>
            )}
        </>
    )
}

export default Contact
