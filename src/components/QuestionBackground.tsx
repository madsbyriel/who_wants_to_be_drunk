import BgImage from '../assets/wwtbam/question_image.jpg'


export interface QuestionBackgroundProps {
    question: string;
    a: string;
    b: string;
    c: string;
    d: string;
}

export default function QuestionBackground({ a, b, c, d, question }: QuestionBackgroundProps) {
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
                position: 'fixed',
                top: '76%',
                left: '23%',
                width: '24%',
                height: '7%',
                zIndex: 1,
            }}
        >
            <h2>{a}</h2>
        </div>

        <div
            style={{
                position: 'fixed',
                top: '76%',
                left: '56%',
                width: '24%',
                height: '7%',
                zIndex: 1,
            }}
        >
            <h2>{b}</h2>
        </div>
        
        <div
            style={{
                position: 'fixed',
                top: '85%',
                left: '23%',
                width: '24%',
                height: '7%',
                zIndex: 1,
            }}
        >
            <h2>{c}</h2>
        </div>

        <div
            style={{
                position: 'fixed',
                top: '85%',
                left: '56%',
                width: '24%',
                height: '7%',
                zIndex: 1,
            }}
        >
            <h2>{d}</h2>
        </div>
    </>
}
