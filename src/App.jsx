import './App.css'
import HomePage from './pages/HomePage'
import OrderPage from './pages/OrderPage'
import SuccessPage from './pages/SuccessPage'
import { Switch,Route } from 'react-router-dom'
import { useState } from 'react'

function App() {
  const [orderData, setOrderData] = useState({});
  return (
    <>
      <Switch>
        <Route exact path="/">
          <HomePage />
        </Route>
        <Route path="/order">
          <OrderPage setOrderData={setOrderData}/>
        </Route>
        <Route path="/success">
          <SuccessPage orderData={orderData}/>
        </Route>
      </Switch>   
    </>
  )
}

export default App
