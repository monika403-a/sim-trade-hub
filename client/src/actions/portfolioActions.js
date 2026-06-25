import axios from 'axios'
import {setAlert} from './alertActions'
import {
    AUTH_ERROR,
    GET_PORTFOLIO,PORTFOLIO_ERROR} from './actionTypes'
import setAuthToken from '../utils/authTokenHeader'
import { useEffect } from 'react'


export const getPortfolio = ()=> async dispatch =>{
    
 
    if(localStorage.token){
       setAuthToken(localStorage.token);
   } 
   
    try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL || "http://localhost:4000"}/api/portfolio/me`);
        dispatch({
         type:GET_PORTFOLIO,
         payload:res.data
        })
    } catch (err) {  
        dispatch({
            type:PORTFOLIO_ERROR,
            payload:{msg:err.response.statusText,status:err.response.status}
        })
    }
}
  
 