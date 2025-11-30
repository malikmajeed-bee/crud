import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home/home'
import About from './Pages/About/about'
import Header from './componants/Header/header'
import Subjects from './Pages/Subjects/subject'
import Teachers from './Pages/Teachers/teachers'
import Lectures from './Pages/Lectures/lectures'
import Exams from './Pages/Exams/exams'
import Login from './Pages/outh/Login/login'
import SignUp from './Pages/outh/Sign Up/signup'
import Students from './Pages/Students/students'


function App() {
 
  const token = localStorage.getItem("student-token") 

  return (
   token ? 
    <>

   <Header/>
   <Routes>
     <Route path="/" element={<Home/>} />
     <Route path="/about" element={<About />} />
     <Route path="/teachers"element={<Teachers/>} />
     <Route path="/students"element={<Students/>} />
     <Route path="/subjects" element={<Subjects/>} />
     <Route path="/lectures" element={<Lectures/>} />
     <Route path="/exams" element={<Exams/>} />
      <Route path="*" element={<Navigate to="/" />} />
   </Routes>
    </>
    : 
    <Routes>
      <Route path="/" element={<SignUp/>} />
      <Route path="/signup" element={<SignUp />} /> 
     <Route path="/login" element={<Login/>} />
     <Route path="*" element={<Navigate to="/login" />} />
     
    </Routes>
     
  );
}

export default App;
