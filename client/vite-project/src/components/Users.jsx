import axios from 'axios';
import React,{useState,useEffect} from 'react'
import {Link} from "react-router-dom";
import { Form, FormControl, Button  } from 'react-bootstrap';


function Users() {
  // const [users,setUsers] = useState([{
  //   Name : "Darshan N",
  //   Email : "darshann679596@gmail.com",
  //   Age : 25
  // }])
  const [users,setUsers] = useState([]);
  const [filteredUser,setFilteredUser] = useState([])
  const [searchTerm,setSearchTerm] = useState("")

  useEffect(() => {
  axios.get("http://localhost:3001/")
    .then((result) => setUsers(result.data))
    .catch((err) => console.log(err))
}, [])
const handleDelete = (id) => {
  axios.delete("http://localhost:3001/deleteUser/"+id)
    .then((result) => {console.log(result)
      setUsers(users.filter((user) => user._id !== id))
    })
    .catch((err) => console.log(err)) 
}
const handleSearchChange = (e) => {
  const value = e.target.value;
  setSearchTerm(value)
  e.preventDefault()
  axios.get("http://localhost:3001/searchUser/"+value)
  .then((result) => {
    console.log(result.data)
    setUsers(result.data)
    setFilteredUser(result.data)
  }).catch((err) => console.log(err))
}
// const handleSearchSubmit = (e) => {
//   e.preventDefault()
//   axios.get("http://localhost:3001/searchUser/"+searchTerm)
//   .then((result) => {
//     console.log(result)
//     setUsers(result.data)
//     setFilteredUser(result.data)
//   }).catch((err) => console.log(err))
// }

  return (
    <div className = "d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className='w-50 bg-white rounded p-3'>
        <Form className="d-flex" >
            <FormControl
              type="search"
              placeholder="Search"
              className="me-2" // 'me-2' provides margin-right in Bootstrap 5
              aria-label="Search"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            {/* <Button variant="outline-success" type="submit">Search</Button> */}
          </Form>
        <div className='text-start'>
        <Link to = "/create" className = "btn btn-success" >Add +</Link>
        </div>
        <table className='table'>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Age</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.age}</td>
                  <td>
                    <Link to={`/update/${user._id}`} className="btn btn-success btn-sm">
                      Update
                    </Link>
                    <button
                      className="btn btn-danger btn-sm ms-2"
                      onClick={() => handleDelete(user._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Users
