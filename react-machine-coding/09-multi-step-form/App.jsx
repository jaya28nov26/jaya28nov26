import React from 'react';
import { useState } from 'react'

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "", email: "", experience: "", skills: ""
  });
  const [errors, setErrors] = useState({});
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => (
      { ...prev, [name]: value }
    ))
  }
  const getStepsError = (step) => {
    const newErrors = {};
    const experience = Number(formData.experience);
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "name is invalid"
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "email is invalid";

    }
    if (step === 2) {
      if ((formData.experience === "" ||
        Number(experience) < 0) || !Number.isFinite(experience)) newErrors.experience = "experience is invalid"
      if (!formData.skills.trim()) newErrors.skills = "skill is requied";
    }
    return newErrors;
  }
  const nextHandler = () => {
    const newErrors = getStepsError(step);

    setErrors(newErrors);
    if(Object.keys(newErrors).length === 0){
      setStep((prev)=>Math.min(prev+1, 3))
    };
  }
  const submitHandler = () => {
    const allErrors={...getStepsError(1), ...getStepsError(2)};
    setErrors(allErrors);
    if(Object.keys(allErrors).length>0){
      setStep(allErrors.name || allErrors.email?1:2);
      return;
    }
    console.log(formData);
    alert("Form submitted successfully!")
    setErrors({});
    setFormData({
      name: "", email: "", experience: "", skills: ""
    })
    setStep(1);
  }
  return (<>
    <button onClick={() => setStep(prev => prev - 1)} disabled={step === 1}>Previous</button>
    {step === 1 && (
      <>
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        <input name="name" required type="text" value={formData.name} onChange={changeHandler} placeholder="Enter name" />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        <input name="email" value={formData.email} onChange={changeHandler} placeholder="Enter email" type="email" /></>
    )}

    {step === 2 && (
      <>
        {errors.experience && <p style={{ color: "red" }}>{errors.experience}</p>}
        <input name="experience" type="number" min="0" value={formData.experience} onChange={changeHandler} placeholder="Enter experience" />
        {errors.skills && <p style={{ color: "red" }}>{errors.skills}</p>}
        <textarea name="skills" required type="text" value={formData.skills} onChange={changeHandler} placeholder="Enter skills" /></>
    )}

    {step === 3 && (
      <>
        <p>{formData.name}</p>
        <p>{formData.email}</p>
        <p>{formData.experience}</p>
        <p>{formData.skills}</p>
        <button onClick={submitHandler}>submit</button>
      </>
    )}
    <button onClick={nextHandler} disabled={step === 3}>Next</button>
  </>
  )
}

export default App
