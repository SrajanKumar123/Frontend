
import {Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField } from '@mui/material'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import axios from 'axios'
import React, { useState } from 'react'
import {  useNavigate } from 'react-router'
import { host } from '../components/Api'
import { toast } from 'react-toastify'

export default function Form() {
    const navigate= useNavigate()
    const [ formData,setFormData]=useState({
      title:'',
      amount:'',
      category:'',
    })
    const handleSubmit=async() => {
      try {
       const res=await axios.post(`${host}/add`,formData)//axios help to call APIs in frontend
      // console.log(res)
      if(res.data.success){
        toast.success(res.data.message)
      }
      navigate('/')
      } catch (error) {
        toast.success(res.data.message)
        console.log(error)
      }
      


    }
  return (
    <div>
    <Box>
        <Typography sx={{ textAlign: "center", fontWeight: "bold" }}>
            Insert My Expense
        </Typography>
    </Box>
    <Box>
        <Paper>
            <TextField id="outlined-basic" label="Expense Title" variant="outlined" fullWidth sx={{mb:2}}
            onChange={(e)=>setFormData({...formData,title:e.target.value})}
            value={formData.title}/>
            <TextField type="number" id=" outlined-basic" label="Expense amount" variant="outlined" fullWidth sx={{mb:2}}
            onChange={(e)=>setFormData({...formData,amount:e.target.value})}
            value={formData.amount}/>
            <FormControl fullWidth sx={{mb:2}}>
  <InputLabel id="demo-simple-select-label">Category</InputLabel>
  <Select         
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    label="Age"
    onChange={(e)=>setFormData({...formData,category:e.target.value})}
    value={formData.category}>
    <MenuItem value='Food'>Food</MenuItem>
    <MenuItem value='Transport'>Trasport</MenuItem>
    <MenuItem value='Other'>Other</MenuItem>
  </Select>
</FormControl>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={handleSubmit}>Submitt</Button>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={()=>navigate('/')}>Return to Expense</Button>
   
        </Paper>
    </Box>                                                       
    </div>
) 
}
