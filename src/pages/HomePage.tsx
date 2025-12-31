import { useNavigate } from "react-router-dom";
import { useAudioProvider } from "../contexts/AudioProvider"

export default function HomePage() {
    const { playTheme } = useAudioProvider();
    const navigate = useNavigate();

    const onKlasse1 = () => {
        navigate(`/clazz?clazz=${1}`)
    }
    const onKlasse2 = () => {
        navigate(`/clazz?clazz=${2}`)
    }
    const onKlasse3 = () => {
        navigate(`/clazz?clazz=${3}`)
    }
    const onKlasse4 = () => {
        navigate(`/clazz?clazz=${4}`)
    }

    return <>
        <div
            style={{
                position: 'fixed',
                top: '10%',
                left: '10%',
            }}
        >
            <button onClick={() => onKlasse1()}>Klasse 1</button>
        </div>
        
        <div
            style={{
                position: 'fixed',
                top: '20%',
                left: '10%',
            }}
        >
            <button onClick={() => onKlasse2()}>Klasse 2</button>
        </div>

        <div
            style={{
                position: 'fixed',
                top: '30%',
                left: '10%',
            }}
        >
            <button onClick={() => onKlasse3()}>Klasse 3</button>
        </div>
        
        <div
            style={{
                position: 'fixed',
                top: '40%',
                left: '10%',
            }}
        >
            <button onClick={() => onKlasse4()}>Klasse 4</button>
        </div>
        
        <div
            style={{
                position: 'fixed',
                top: '10%',
                left: '80%',
            }}
        >
            <button onClick={() => playTheme()}>Theme</button>
        </div>
    </>
        
    
}
