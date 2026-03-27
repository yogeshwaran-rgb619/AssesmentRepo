import {BrowserRouter,Route,Routes} from 'react-router-dom'
import AddEmployee from './components/AddEmployee'
import ViewEmployee from './components/ViewEmploye'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/add' element={<AddEmployee/>}/>
        <Route path='/' element={<ViewEmployee/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
