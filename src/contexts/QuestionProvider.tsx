import { createContext, useContext, type ReactNode } from "react";

const QuestionContext = createContext<undefined | QuestionService>(undefined)

export interface QuestionService {
    questions: Question[];
}

export interface Question {
    question: () => string;
    answer: () => 'a' | 'b' | 'c' | 'd';
    a: () => string;
    b: () => string;
    c: () => string;
    d: () => string;
    clazz: () => 1 | 2 | 3 | 4;
}

export interface QuestionProviderProps {
    children: ReactNode[];
}

export default function QuestionProvider({ children }: QuestionProviderProps): ReactNode {
    return <QuestionContext.Provider value={undefined}>
    </QuestionContext.Provider>
}

export function useQuestionProvider(): QuestionService {
    const service = useContext(QuestionContext);
    if (service == undefined)
        throw "question service is uninitialized!";
    return service
}

interface QuestionObject {
    a: string;
    b: string;
    c: string;
    d: string;
    question: string;
    answer: 'a' | 'b' | 'c' | 'd';
    clazz: 1 | 2 | 3 | 4;
}

const questions: QuestionObject[] = [
]
