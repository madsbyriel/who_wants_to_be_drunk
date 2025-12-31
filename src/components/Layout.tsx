import { Outlet, useNavigate } from "react-router-dom";
import BgImage from '../assets/wwtbam/background.jpg'

export default function Layout() {
    const navigate = useNavigate();

    return <main>
        <div
            style={{
                position: 'fixed',
                top: '1%',
                left: '1%',
            }}
        >
            <button onClick={() => navigate('/')}>
                Home
            </button>
        </div>

        <img 
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: -10
            }} 
            src={BgImage} 
        />

        <Outlet />
    </main>
}
