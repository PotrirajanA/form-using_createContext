import React, { useContext, useState } from 'react'
import UserContext from '../Context/Usercontext'

const Form = () => {
   
    const {handleChange,addData,editId,userInfo} = useContext(UserContext);
     
  return (
    <>
    <div>
        <input
          type="text"
          placeholder="Enter Name "
          name="name"
          value={userInfo.name}
          onChange={handleChange}
        />
        <input
          type="number"
          placeholder="Enter age "
          name="age"
          value={userInfo.age}
          onChange={handleChange}
        />
        <input
          type="number"
          placeholder="Enter mobile "
          name="mobile"
          value={userInfo.mobile}
          onChange={handleChange}
        />
        <input
          type="email"
          placeholder="Enter Email "
          name="email"
          value={userInfo.email}
          onChange={handleChange}
        />
        <button onClick={addData}>{editId ? "Update" : "Add"}</button>
      </div></>
  )
}

export default Form