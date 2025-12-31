import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import AudioProvider from './contexts/AudioProvider.tsx'
import QuestionProvider from './contexts/QuestionProvider.tsx'

createRoot(document.getElementById('root')!).render(
    <AudioProvider>
        <QuestionProvider>
            <StrictMode>
                <App />
            </StrictMode>,
        </QuestionProvider>
    </AudioProvider>
)
