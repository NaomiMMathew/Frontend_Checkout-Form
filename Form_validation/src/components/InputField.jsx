// src/components/InputField.jsx
import React from 'react';

function InputField({ label, name, type, formik, placeholder }) {
  const isError = formik.touched[name] && formik.errors[name];

  return (
    <div className="mb-4">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values[name]}
        className={isError ? 'error' : ''}
      />
      {isError && <p className="error-message">{formik.errors[name]}</p>}
    </div>
  );
}

export default InputField;
