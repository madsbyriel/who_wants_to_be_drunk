import './App.css'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'

function App() {
  return <HashRouter>
        <Routes>
            <Route element={<Layout />}>
                <Route path='/' element={<HomePage />} />
            </Route>
        </Routes>
    </HashRouter>
}

export default App
