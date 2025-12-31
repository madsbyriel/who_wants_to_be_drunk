import './App.css'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ClazzPage from './pages/ClazzPage'
import QuestionPage from './pages/QuestionPage'

function App() {
  return <HashRouter>
        <Routes>
            <Route element={<Layout />}>
                <Route path='/' element={<HomePage />} />
                <Route path='/clazz' element={<ClazzPage />} />
                <Route path='/question' element={<QuestionPage />} />
            </Route>
        </Routes>
    </HashRouter>
}

export default App
