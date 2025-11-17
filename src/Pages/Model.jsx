import React from 'react'

const Model = ({visible}) => {
    if(!visible) return null;
  return (
    <div className='modal-overlay'>
    <div className='model-box'>
        <center>
      <h1>Please enter valid name and password</h1></center>
    </div></div>
  )
}

export default Model