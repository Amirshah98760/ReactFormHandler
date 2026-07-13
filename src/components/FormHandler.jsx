import React, { useState } from "react";

const FormHandler = () => {
  const [showForm, setShowForm] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    contactNumber: "+92",
    address: "",
    city: "",
    state: "",
    country: "",
    gender: "Male",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.contactNumber) newErrors.contactNumber = "Contact Number is required";
    else if (!/^\d+$/.test(formData.contactNumber))
      newErrors.contactNumber = "Contact Number must be numeric";
    else if (formData.contactNumber.length !== 11)
      newErrors.contactNumber = "Contact Number must be exactly 12 digits";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    console.log("Submitted Data:", formData);

    // Reset form
    setFormData({
      name: "",
      lastName: "",
      email: "",
      contactNumber: "+92",
      address: "",
      city: "",
      state: "",
      country: "",
      gender: "Male",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start p-5">
      {/* Toggle Button */}
    <div className="flex justify-end w-full max-w-2xl">
        <button
        onClick={() => setShowForm(!showForm)}
        className="mb-6 bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800  cursor-pointer"
      >
        {showForm ? "Hide Form" : "Show Form"}
      </button>
    </div>

      {/* Form Card */}
      {showForm && (
        <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-8">
          <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Form Handler
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium">Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium">Last Name:</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium">Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-sm font-medium">Contact Number:</label>
              <input
                type="text"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                maxLength={12}
                className="w-full border px-3 py-2 rounded"
              />
              {errors.contactNumber && <p className="text-red-500 text-sm">{errors.contactNumber}</p>}
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium">Address:</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* City & State */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">City:</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">State:</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
            </div>

            {/* Country */}
            <div>
              <label className="block text-sm font-medium">Country:</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium">Gender:</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 cursor-pointer"
            >
              Submit
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default FormHandler;
