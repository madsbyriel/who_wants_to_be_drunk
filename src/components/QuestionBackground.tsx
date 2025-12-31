import { useEffect, useState } from 'react';
import BgImage from '../assets/wwtbam/question_image.jpg'
import { useAudioProvider } from '../contexts/AudioProvider';


export interface QuestionBackgroundProps {
    question: string;
    answer: 'a' | 'b' | 'c' | 'd';
    a: string;
    b: string;
    c: string;
    d: string;
}

export default function QuestionBackground({ a, b, c, d, question, answer }: QuestionBackgroundProps) {
    const { playQuestionTheme, playCorrectAudio, playWrongAudio } = useAudioProvider();
    const [guess, setGuess] = useState<undefined | 'a' | 'b' | 'c' | 'd'>()
    const [backgroundA, setBackgroundA] = useState<'transparent' | 'orange' | 'green'>('transparent')
    const [backgroundB, setBackgroundB] = useState<'transparent' | 'orange' | 'green'>('transparent')
    const [backgroundC, setBackgroundC] = useState<'transparent' | 'orange' | 'green'>('transparent')
    const [backgroundD, setBackgroundD] = useState<'transparent' | 'orange' | 'green'>('transparent')

    const [spaceCount, setSpaceCount] = useState(0)

    useEffect(() => {
        const handleKeyPress = (e: any) => {
            if (e.key === ' ' || e.code === 'Space') {
                setSpaceCount(prev => prev + 1)
            }
        };

        window.addEventListener('keydown', handleKeyPress);

        // Cleanup
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
        };
    }, []);

    const showA = spaceCount >= 1;
    const showB = spaceCount >= 2;
    const showC = spaceCount >= 3;
    const showD = spaceCount >= 4;

    const [hasPlayed, setHasPlayed] = useState(false);

    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (guess != undefined) {
            playQuestionTheme()
        }
    }, [guess])

    useEffect(() => {
        let interval: number;

        if (isRunning) {
            interval = setInterval(() => {
                setSeconds(prev => {
                    const newValue = prev + 1;

                    console.log(`seconds: ${seconds}`);

                    // Do something on each increment
                    if (seconds > 3) {
                        if (answer == 'a')
                            setBackgroundA('green')
                        else if (answer == 'b')
                            setBackgroundB('green')
                        else if (answer == 'c')
                            setBackgroundC('green')
                        else if (answer == 'd')
                            setBackgroundD('green')

                        if (!hasPlayed)
                        {
                            if (answer == guess)
                                playCorrectAudio()
                            else
                                playWrongAudio()

                            setHasPlayed(true)
                        }
                    }
                    else if (guess == 'a')
                        setBackgroundA('orange')
                    else if (guess == 'b')
                        setBackgroundB('orange')
                    else if (guess == 'c')
                        setBackgroundC('orange')
                    else if (guess == 'd')
                        setBackgroundD('orange')

                    return newValue;
                });
            }, 1000);
        }

        return () => clearInterval(interval);
    }, [isRunning, seconds]);

    return <>
        <img
            style={{
                position: 'fixed',
                top: '0%',
                left: '0%',
                width: '100%',
                height: '100%',
                objectFit: 'fill',
                zIndex: -1
            }} 

            src={BgImage} 
        />
        
        <div 
            style={{
                position: 'fixed',
                top: '63%',
                left: '20%',
                width: '60%',
                height: '10%',
                zIndex: 1,
            }}
        >
            <h2>{question}</h2>
        </div>
        
        <div 
            style={{
                background: backgroundA,
                position: 'fixed',
                top: '76%',
                left: '23%',
                width: '24%',
                height: '7%',
                zIndex: 1,
            }}
        >
            {showA && <button onClick={() => {setGuess('a'); setIsRunning(true);}} style={{ background: 'transparent'}}><h2>{a}</h2></button>}
        </div>

        <div
            style={{
                background: backgroundB,
                position: 'fixed',
                top: '76%',
                left: '56%',
                width: '24%',
                height: '7%',
                zIndex: 1,
            }}
        >
            {showB && <button onClick={() => {setGuess('b'); setIsRunning(true);}} style={{ background: 'transparent'}}><h2>{b}</h2></button>}
        </div>
        
        <div
            style={{
                background: backgroundC,
                position: 'fixed',
                top: '85%',
                left: '23%',
                width: '24%',
                height: '7%',
                zIndex: 1,
            }}
        >
            {showC && <button onClick={() => {setGuess('c'); setIsRunning(true);}} style={{ background: 'transparent'}}><h2>{c}</h2></button>}
        </div>

        <div
            style={{
                background: backgroundD,
                position: 'fixed',
                top: '85%',
                left: '56%',
                width: '24%',
                height: '7%',
                zIndex: 1,
            }}
        >
            {showD && <button onClick={() => {setGuess('d'); setIsRunning(true);}} style={{ background: 'transparent'}}><h2>{d}</h2></button>}
        </div>
    </>
}
