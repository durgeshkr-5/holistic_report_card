import React, { createContext, useContext, useState } from "react";

const FoundationContext = createContext();
// eslint-disable-next-line react-refresh/only-export-components
export const useFoundation = () => useContext(FoundationContext);

export const FoundationProvider = ({ children }) => {
  const [activeStep, setActiveStep] = useState("general");

  const [formData, setFormData] = useState({
    studentName: "",
    age: "",
    academicYear: "2024-25",
    schoolName: "",
  });

  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <FoundationContext.Provider
      value={{
        activeStep,
        setActiveStep,
        formData,
        updateField
      }}
    >
      {children}
    </FoundationContext.Provider>
  );
};