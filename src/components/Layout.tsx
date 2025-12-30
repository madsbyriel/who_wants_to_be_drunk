import { Outlet } from "react-router-dom";
import BgImage from '../assets/wwtbam/background.jpg'

export default function Layout() {
    return <main>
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
