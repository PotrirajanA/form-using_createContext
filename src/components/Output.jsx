import React from 'react'
import { useContext } from 'react'
import UserContext from '../Context/Usercontext'

const Output = () => {

  const {users,handleEdit,handleDelete} = useContext(UserContext);

  return (
    <div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.mobile}</td>
                <td>{user.email}</td>
                <td>
                  <button onClick={()=>handleEdit(user)}>Edit</button>
                  <button onClick={()=>handleDelete(user.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </thead>
        </table>
      </div>
  )
}

export default Output