import { createContext, useContext, useState, type ReactNode } from "react";
import ThemeAudio from "../assets/wwtbam/start_theme.mp3";
import StartQuestionAudio from "../assets/wwtbam/enter_question.mp3";
import SuspenseAudio from "../assets/wwtbam/suspense.mp3";
import CorrectAudio from "../assets/wwtbam/correct.mp3";
import WrongAudio from "../assets/wwtbam/wrong.mp3";

export interface AudioService {
    playTheme: () => void;
    playQuestionTheme: () => void;
    playSuspenseAudio: () => void;
    playCorrectAudio: () => void;
    playWrongAudio: () => void;
}

const AudioContext = createContext<undefined | AudioService>(undefined);

export interface AudioProviderProps {
    children: ReactNode;
}

export default function AudioProvider({ children }: AudioProviderProps): ReactNode {
    const [theme] = useState(new Audio(ThemeAudio));
    const [enterQuestionTheme] = useState(new Audio(StartQuestionAudio));
    const [suspenseAudio] = useState(new Audio(SuspenseAudio));
    const [correctAudio] = useState(new Audio(CorrectAudio));
    const [wrongAudio] = useState(new Audio(WrongAudio));

    const service = {
        playTheme: async () => {
            theme.currentTime = 0;
            await theme.play()
        },
        playQuestionTheme: async () => {
            enterQuestionTheme.currentTime = 0;
            await enterQuestionTheme.play();
        },
        playSuspenseAudio: async() => {
            suspenseAudio.currentTime = 0;
            await suspenseAudio.play();
        },
        playCorrectAudio: async() => {
            correctAudio.currentTime = 0;
            await correctAudio.play()
        },
        playWrongAudio: async() => {
            wrongAudio.currentTime = 0;
            await wrongAudio.play()
        }
    }

    return <AudioContext.Provider value={service}>
        {children}
    </AudioContext.Provider>;
}

export function useAudioProvider(): AudioService {
    const service = useContext(AudioContext);
    if (service == undefined)
        throw "expected audio context to be initialized";

    return service;
}
