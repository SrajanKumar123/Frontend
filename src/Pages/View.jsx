import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Table from "../components/Table";
import React, { useState,useEffect } from "react";
import Float from "../components/FloatButton";
import { toast } from "react-toastify";
import axios  from 'axios';
import {host} from '../components/Api'

export default function View() {

  const [Expense,setExpense]=useState([]);//useState is a hook
  const fetchData=async()=>{
    try {
      const res= await axios.get(`${host}/view`);//calling the API
      console.log(res)
      if(res.data.success){
        setExpense(res.data.data)

      }
    } catch (error) {
      console.log(error)
      toast.error(res.data.message)
      
    }
  }
  console.log("this is data",Expense)
 //useEffect used to fetch data with out clicking button
 useEffect(()=>{
  fetchData();//calling function
 },[]//[] is dependency array
)
 
  return (
    <div>
      <Typography sx={{ textAlign: "center", fontWeight: "bold" }}>
        Expense tracker
      </Typography>
      <Box>
        <Table fetchedData={Expense}/>
        <Float/>
      </Box>
    </div>
  )
}
