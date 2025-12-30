import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import ThemeAudio from "../assets/wwtbam/start_theme.mp3";
import StartQuestionAudio from "../assets/wwtbam/enter_question.mp3";

export interface AudioService {
    playTheme: () => void;
    enterQuestionTheme: () => void;
}

const AudioContext = createContext<undefined | AudioService>(undefined);

export interface AudioProviderProps {
    children: ReactNode[];
}

export default function AudioProvider({ children }: AudioProviderProps): ReactNode {
    const [theme] = useState(new Audio(ThemeAudio));
    const [enterQuestionTheme] = useState(new Audio(StartQuestionAudio));

    const service = {
        playTheme: async () => {
            theme.currentTime = 0;
            await theme.play()
        },
        enterQuestionTheme: async () => {
            enterQuestionTheme.currentTime = 0;
            await enterQuestionTheme.play();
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
