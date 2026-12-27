import React from 'react'

const Confirm = ({mutation,text,handleClick}) => {
  return (
    <div className="confirmOverlay">
    <div className="box">
    
      <p className="txt">{mutation.isError ? mutation.error?.response.message || mutation.error.message :`Product ${text} successfully`}</p>
      <button onClick={handleClick} className="view doone">
        Done
      </button>
    </div>
  </div>
  )
}

export default Confirm
