
import NavBar from './component/NavBar'
import Create from './component/Create'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Read from './component/Read'
import Update from './component/Update'


const App = () => {
  return (
    <div >
      <BrowserRouter>
        <NavBar />
       <Routes>
          <Route path='/' element={<Create />} />
          <Route path='/read' element={<Read />} />
          <Route path='/edite/:id' element ={<Update/>}/>
       </Routes>
      </BrowserRouter>
     
    </div>
  )
}

export default App
