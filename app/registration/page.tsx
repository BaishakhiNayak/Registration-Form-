'use client'
import React from 'react'
import { useState } from 'react';

type RegisterForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  mobile: string;
  gender: "male" | "female" | "other" | "";
  country: string;
  address: string;
};

type FieldConfig =
  | {
      type: "input";
      name: keyof RegisterForm;
      label: string;
      inputType: string;
    }
  | {
      type: "radio";
      name: keyof RegisterForm;
      label: string;
      options: string[];
    }
  | {
      type: "select";
      name: keyof RegisterForm;
      label: string;
      options: string[];
    }
  | {
      type: "textarea";
      name: keyof RegisterForm;
      label: string;
    };

const fields: FieldConfig[] = [
  { type: "input", name: "name", label: "Full Name", inputType: "text" },
  { type: "input", name: "email", label: "Email", inputType: "email" },
  { type: "input", name: "password", label: "Password", inputType: "password" },
  { type: "input", name: "confirmPassword", label: "Confirm Password", inputType: "password"},
  { type: "input", name: "mobile", label: "Mobile No", inputType: "tel" },
  { type: "radio", name: "gender", label: "Gender", options: ["male", "female", "other"],},
  { type: "select", name: "country", label: "Country", options: ["India", "USA", "UK", "China", "Japan"],},
  { type: "textarea", name: "address", label: "Address" },
];


const page = () => {

  const [formData, setFormData] = useState<RegisterForm>({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  mobile: "",
  gender: "",
  country: "",
  address: "",
});

const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();          
  console.log(formData);       
};

  

  return (   
    <div className="min-h-screen flex items-center justify-center">
      <form className="w-full max-w-sm p-6 border rounded shadow mt-6 mb-6" 
      onSubmit={handleSubmit}>

        <h2 className="text-xl font-bold mb-4 text-center">
          Registration Form
        </h2>

        {fields.map((field) => {
          if (field.type === "input") {
            return (
              <div key={field.name}>
                <label className="block mb-1">{field.label}</label>
                <input
                  type={field.inputType}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  className="w-full  p-2 border rounded"
                />
              </div>
            );
          }

          if (field.type === "radio") {
            return (
              <div key={field.name} className="mb-3">
                <label className="block mb-1">{field.label}</label>
                <div className="flex gap-4">
                  {field.options.map((opt) => (
                    <label key={opt} className="flex items-center gap-1">
                      <input
                        type="radio"
                        name={field.name}
                        value={opt}
                        checked={formData[field.name] === opt}
                        onChange={handleChange}
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>
            );
          }

          if (field.type === "select") {
            return (
              <div key={field.name}>
                <label className="block mb-1">{field.label}</label>
                <select
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full mb-1 p-2 border rounded"
                >
                  <option value="">Select</option>
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            );
          }

          if (field.type === "textarea") {
            return (
              <div key={field.name}>
                <label className="block mb-1">{field.label}</label>
                <textarea
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  className="w-full mb-2 p-2 border rounded"
                />
              </div>
            );
          }

          return null;
        })}

        <button
        type="submit"
        className="w-full bg-black text-white py-2 rounded mt-4"
        >
        Register
        </button>

      </form>
    </div>
  );

}

export default page
