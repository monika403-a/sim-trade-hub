import React, { Fragment,useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar_  from "./components/layout/SiteHeader";

  
 
 
import Alert_ from "./components/layout/AlertBanner";
//redux
import Login from "./components/auth/Auth";
import { loadUser } from "./actions/authActions";
import { Provider } from "react-redux";
import PrivateRoute from "./components/routing/PrivateRoute";
import store from "./store";
import setAuthToken from "./utils/authTokenHeader";
import UserProfile from "./components/Portfolio/PortfolioOverview";
import StockList from "./components/Stocks/MarketBoard";
import AddStockForm from "./components/Stocks/AdminStockForm";
import StockMarketNews from "./components/Stocks/MarketNews";
import Transactions from "./components/Portfolio/TradeHistory";
import Footer from "./components/layout/SiteFooter";
import PrivacyPolicy from "./components/layout/PrivacyPage";
import AboutUs from "./components/layout/AboutPage";
import NotFoundPage from "./components/layout/NotFoundPage";
import PortfolioTable from "./components/Portfolio/LeaderboardTable";
if(localStorage.token){
   setAuthToken(localStorage.token); 
}
const App = ( ) => {
   useEffect(()=>{
      store.dispatch(loadUser());
  
   

   },[localStorage.getItem('token')])
  return (
    <Provider store={store}>
      <Router>
        <Fragment> 
          <Navbar_  />
       
          
        
            <Routes>
             

            </Routes>
            <div className="">
          <Alert_/>

            <Routes>
              <Route path="/" element={<Login />} />
              <Route path= "/dashboard" element={<PrivateRoute><UserProfile/></PrivateRoute>}/>
              <Route path="/stocks" element={<StockList />} />
              <Route path="/result" element={<PortfolioTable />} />
              <Route path="/transactions" element={<PrivateRoute><Transactions/></PrivateRoute>} />
              <Route path="/add/stock" element={<AddStockForm />} />
              <Route path="/news" element={<StockMarketNews />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/*" element={<NotFoundPage/>} />
              </Routes>
          </div>
            
        <Footer/>    
        </Fragment>
      </Router>
    </Provider>
  );
};

export default App;
