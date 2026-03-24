import React from 'react'
import { useEffect, useState } from 'react'
import { useParams } from "react-router-dom";
import axios from 'axios';
import '../Edit Departments/edit.css';


function EditDepartment() {
  const { id } = useParams();
  const [department, setDepartment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    dep_name: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  useEffect(() => {
    fetch(`http://localhost:3000/api/department/${id}`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(response => {
        if (response.success) {
          setDepartment({
            dep_name: response.department.dep_name,
            description: response.department.description,
            updatedAt: response.department.updatedAt
          })
        }
      }).catch(err => console.log(err))
  }, [])


  if (!department) {
    return <div>Loading...</div>
  }

  const handleUpdate = () => {
    try {
      const response = axios.put(`http://localhost:3000/api/department/${id}/update`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );
      console.log(response)
    } catch (err) {
      console.log(err)
    }
  };



  return (
    <div className='MainContainer'>
      <div className='section-1'>
        <h1>Department</h1>
        <h3>{department.dep_name}</h3>
        <h1>Description</h1>
        <p>{department.description}</p>
        <p className='date'>Last Changed: {department.updatedAt}</p>
        <button onClick={() =>
          setShowModal(true)
        }>Want to Update?</button>
      </div>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Update Department</h2>

            <input
              type="text"
              name="dep_name"
              placeholder="Department Name"
              value={formData.dep_name}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
            />

            <div className="modal-buttons">
              <button onClick={handleUpdate}>Update</button>
              <button onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EditDepartment
