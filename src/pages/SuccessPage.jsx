import './SuccessPage.css'
import logo from "../../images/iteration-1-images/logo.svg"
const SuccessPage =  ( {orderData} ) => {
  return (
      <div className="successPage container">
          <img src={logo} className="logo"/>
          <p className='successName'>{orderData.name}</p>
          <p className="successText">TEBRIKLER!<br/>SIPARISINIZ ALINDI!</p>
      </div>  
  );
};

export default SuccessPage;