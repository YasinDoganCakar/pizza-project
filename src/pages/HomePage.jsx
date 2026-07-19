import './HomePage.css'
import { useHistory } from "react-router-dom";
import logo from "../../images/iteration-1-images/logo.svg"
function HomePage(){
    const history = useHistory();
    return ( 
        <div className="homePage">
           <img src={logo} className="logo"/>
           <div className='homeText'>
            <span>KOD ACIKTIRIR</span>
            <span>PİZZA, DOYURUR</span>
           </div>
            <button 
            type="button" 
            className="homeButton" 
            onClick={()=>{history.push("/order")}}>
                ACIKTIM
            </button>  
        </div>  
    );     
}

export default HomePage;