"use client";

import { useEffect, useState } from "react";
import "./globals.css";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    age: "",
    city: "",
    email: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Empty Validation
    if (
      form.name.trim() === "" ||
      form.age.trim() === "" ||
      form.city.trim() === "" ||
      form.email.trim() === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    // Duplicate Email Validation
    const emailExists = users.some(
      (user) =>
        user.email.toLowerCase() === form.email.toLowerCase() &&
        user.id !== editId
      );

      console.log(users)


    if (emailExists) {
      alert("This email is already registered.");
      return;
    }

    if (editId) {
      // Update
      const updatedUsers = users.map((user) =>
        user.id === editId ? { ...form, id: editId } : user
      );

      setUsers(updatedUsers);
      alert("User Updated Successfully!");
      setEditId(null);
    } else {
      setUsers([
        ...users,
        {
          id: Date.now(),
          ...form,
        },
      ]);

      alert("User Added Successfully!");
    }

    setForm({
      name: "",
      age: "",
      city: "",
      email: "",
    });
  };

  const handleDelete = (id) => {
    if (confirm("Delete User?")) {
      setUsers(users.filter((item) => item.id !== id));
    }
  };

  const handleEdit = (user) => {
    setForm(user);
    setEditId(user.id);
  };

  const filteredUsers = users.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.age.toString().includes(search) ||
    item.city.toLowerCase().includes(search.toLowerCase()) ||
    item.email.toLowerCase().includes(search.toLowerCase()) 
  );

  return (
    <div className="container">

      <h1>Student Data Table</h1>

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <button>
          {editId ? "Update User" : "Add User"}
        </button>

      </form>

      <input
        className="search"
        placeholder="Search Name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>

        <thead>

          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Email</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (

              <tr key={user.id}>

                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.city}</td>
                <td>{user.email}</td>

                <td className="buttons">

                  <button
                    className="edit"
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>
                  

                  <button
                    className="delete"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))
          ) : (
            <tr>
              <td colSpan="5">No Data Found</td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}