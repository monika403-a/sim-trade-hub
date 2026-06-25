import { combineReducers } from "redux";
import alert from "./alertReducer"
import auth from './authReducer'
import userprofile from "./portfolioReducer";
import stocks from "./marketReducer";
import news from './newsReducer'
export default combineReducers({
alert,auth,userprofile,stocks,news

}) 