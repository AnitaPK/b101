import React from 'react'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import ProjectList from './components/ProjectList'
import ProjectForm from './components/ProjectForm'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ProjectList />}></Route>
        <Route path='/project' element={<ProjectForm />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App