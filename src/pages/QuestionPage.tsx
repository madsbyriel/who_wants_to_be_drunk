import type { ReactNode } from "react";
import { useAudioProvider } from "../contexts/AudioProvider";
import { useSearchParams } from "react-router-dom";
import { useQuestionProvider } from "../contexts/QuestionProvider";
import QuestionBackground from "../components/QuestionBackground";

export default function QuestionPage(): ReactNode {
    const { playSuspenseAudio } = useAudioProvider();
    const { questions } = useQuestionProvider();
    const [params] = useSearchParams();
    const idS = params.get('id')
    if (idS == undefined) throw "id shouldn't be undefined";
    const id = parseInt(idS);
    const question = questions()[id];





    playSuspenseAudio()

    return <QuestionBackground
        a={question.a()}
        b={question.b()}
        c={question.c()}
        d={question.d()}
        question={question.question()}
        answer={question.answer()}
    />
}
