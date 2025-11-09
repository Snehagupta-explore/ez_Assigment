import "./Services.css"
import image1 from "./assets/image.png"
import Menu from "./assets/Menu.png"
import vector from "./assets/Vector.png"
import Frame from "./assets/Frame.png"
import Frame1 from "./assets/Frame(1).png"
import Frame2 from "./assets/Frame(2).png"
import Footer from "./assets/footer.png"
import { useNavigate } from "react-router-dom"

function Service() {
    const navigate = useNavigate();

    return (
        <>
            <div className="navbar">
                <img src={image1} alt="logo" id="logo" onClick={() => navigate("/")} />
                <img src={Menu} alt="menu" id="logo" />
            </div>

            <div>
                <h2 id="storyboardHead">The storyboard reveals the breadth of our craft.</h2>
                <img src={vector} alt="img" id="border" />
            </div>
            <div className="photos">

                <img src={Frame} alt="img" />
                <img src={Frame1} alt="img" />
                <img src={Frame2} alt="img" />
            </div>

            <footer>
                <img src={Footer} alt="foote" />
            </footer>
        </>
    )
}
export default Service