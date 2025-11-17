import React from 'react'
 import { Routes,Route } from 'react-router-dom'
 import Login from './Pages/Login'
 import Admin from './Pages/Admin'
 import User from './Pages/User'
 import Model from './Pages/Model'
 const App = () => {
   return (
     <div>
       <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/admin' element={<Admin/>} />
        <Route path='/user' element={<User/>} />
        <Route path='/model' element={<Model/>} />
       </Routes>
     </div>
   )
 }
 
 export default App