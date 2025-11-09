import "./Portfolio.css"
import cam from "./assets/Cam.png"
import image1 from "./assets/image.png";
import Menu from "./assets/Menu.png";
import Group from "./assets/Group.png";
import Footer from "./assets/Footer.png";
import Rectangle from "./assets/Rectangle(1).png";
import { useNavigate } from "react-router-dom"
function Portfolio() {
    const navigate = useNavigate();
    return (
        <>
            <div className="navbar">
                <img src={image1} alt="logo" id="logo" onClick={() => navigate("/")} />
                <img src={Menu} alt="menu" id="logo" />
            </div>
            <div className="grid-contain">
                <div>
                    <img src={cam} alt="img" id="cam" />
                </div>

                <div>
                    <h2 id="highlight">The Highlight Reel</h2>
                    <p id="sub-high">Watch the magic we’ve captured.</p>

                    <div>
                        <img src={Group} alt="group" id="group" />
                        <img src={Rectangle} alt="img" id="rec1" />
                        <img src={Rectangle} alt="img" id="rec2" />
                    </div>
                </div>
                <div>
                    <img src={Footer} alt="footer" id="footer" />
                </div>
            </div>
        </>
    )
}
export default Portfolio;