import "./Team.css"
import image1 from "./assets/image.png"
import Menu from "./assets/Menu.png"
import Group2 from "./assets/Group2.png"
import gate from "./assets/gate.png"
import Group1 from "./assets/Group1.png"
import { useNavigate } from "react-router-dom"

function Team() {
    const navigate = useNavigate();
    return (
        <>
            <div className="navbar">
                <img src={image1} alt="logo" id="logo" onClick={() => navigate("/")} />
                <img src={Menu} alt="menu" id="logo" />
            </div>
            <div>
                <img src={Group2} style={{ height: "250px" }} id="group2" alt="group" />
            </div>
            <div>
                <img src={Group1} style={{ height: "200px" }} id="group1" alt="grop" />
            </div>
            <div>
                <img src={gate} style={{ height: "200px" }} id="gate" alt="gate" />
            </div>
            <div>
                <h1 id="line1">Take a closer look at the stories V bring to life.</h1>
                <button id="viewBtn" onClick={() => navigate("/Portfolio")}>View Protfolio</button>
            </div>
        </>
    )
}
export default Team;