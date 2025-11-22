import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StudentList from './components/StudentList'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddStudent from './components/AddStudent'
import UpdateStudent from './components/UpdateStudent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <h1>Mr Iranna</h1>

    <Routes>
      <Route path='/' element={<StudentList></StudentList>}/>
      <Route path='/add' element={<AddStudent></AddStudent>}/>
      <Route path='/update/:id' element={<UpdateStudent></UpdateStudent>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
