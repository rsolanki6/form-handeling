import React, { useState } from 'react';

function App() {

  const [data, setData] = useState({
    name: "",
    email: "",
    age:"",
    salary:"",
  });

  const handleChangeForm = (e) => {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value
    });
  };

  const addFormData = (e) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <>
      <form onSubmit={addFormData} className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl space-y-4">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Form Data Handling
        </h2>

        {/* Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Name</label>
          <input type="text" name="name" value={data.name} onChange={handleChangeForm} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Enter your name" />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input type="text" name="email" value={data.email} onChange={handleChangeForm} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Enter your email" />
        </div>

        {/* Age */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Age</label>
          <input type="text" name="age" value={data.age} onChange={handleChangeForm} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Enter your age" />
        </div>

        {/* Salary */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Salary</label>
          <input type="text" name="salary" value={data.salary} onChange={handleChangeForm} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Enter your salary"/>
        </div>

        {/* Button */}
        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200">
          Submit
        </button>
      
      </form>
    </>
  );
}

export default App;