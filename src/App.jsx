import React, { useState } from "react";
import { v4 as uuid } from 'uuid';
import Output from "./components/Output";
import Form from "./components/Form";
import UserContext from "./Context/Usercontext";

const App = () => {
  const [users, setUsers] = useState([]);
  const[editId, setEditId] = useState(null);

   const [userInfo, setUserInfo] = useState({
    id: uuid(),
    name: "",
    age: "",
    mobile: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addData = ()=>{
      if (
    !userInfo.name.trim() ||
    !userInfo.age.trim() ||
    !userInfo.mobile.trim() ||
    !userInfo.email.trim()
  ) {
    alert("All fields are required");
    return;
  }
    if(!editId){
      setUsers([userInfo, ...users]);
    }
    else{
      setUsers(users.map((user)=> user.id === editId ? userInfo : user ))
    }
     setUserInfo({
      id: uuid(),
       name: "",
    age: "",
    mobile: "",
    email: "",
    })
    setEditId(null)
  };

  const handleDelete = (id) =>(
    setUsers(users.filter((user)=>user.id !== id))
    
  );

const handleEdit = (user) => {
  setUserInfo(user);
  setEditId(user.id);
};

  return (
    <>
    <UserContext.Provider value={{
      handleEdit,
      handleDelete,
      users,
      editId,
      userInfo,
      handleChange,
      addData
    }}>
      
      <Form />
      <Output />

    </UserContext.Provider>
      
    </>
  );
};

export default App;
