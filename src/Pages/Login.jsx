import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Model from './Model';
 
const Login = () => {
    const navigate=useNavigate();    
    const [name,setname]=useState();
    const [password,setpassword]=useState();
    const [showmodel,setModel]=useState(false)
     
 
    const login =()=>{
    if(name=="pravin" && password=="2142"){
      navigate("/admin")  
  }

    else if (name=="kani" && password=="1234"){
 
navigate("/user");
}
else if(name&&password) {
setModel(true);
setTimeout(()=>{
  setModel(false);  
},3000);
   
}
 
    }
  return (
    <div className='login'>

        <div className='backgroundcolor'> 
                 <input type="text"
      value={name}
      onChange={(e)=>setname(e.target.value)}
      placeholder='Name' 
      required
      className='text'
      /><br />
      <input type="password"
      value={password}
      onChange={(e)=>setpassword(e.target.value)}
      placeholder='password'
      className='pass'
      required
       /><br /> 
       <button onClick={login} className='loginbutton'>Login  </button>
       </div>
       <Model visible={showmodel}/>
   

    </div>
  )
}

export default Login