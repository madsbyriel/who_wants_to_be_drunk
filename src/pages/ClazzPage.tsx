import type { ReactNode } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuestionProvider, type Question } from "../contexts/QuestionProvider";

export default function ClazzPage(): ReactNode {
    const { questions, clazz1, clazz2, clazz3, clazz4 } = useQuestionProvider();
    const [params] = useSearchParams()
    const clazz = params.get('clazz');
    const navigate = useNavigate();

    if (clazz == undefined)
        throw "clazz was undefined"

    const clazzId = parseInt(clazz);

    let questionsClazz;
    if (clazzId == 1)
        questionsClazz = clazz1()
    else if (clazzId == 2)
        questionsClazz = clazz2()
    else if (clazzId == 3)
        questionsClazz = clazz3()
    else if (clazzId == 4)
        questionsClazz = clazz4()
    else
        throw "clazz id was not in allowed range"

    const onQuestionClick = (q: Question, _: number) => {
        const qs = questions();
        let idx = -1;
        for (let i = 0; i < qs.length; i++) {
            const question = qs[i];
            if (question.question == q.question) {
                idx = i;
                break;
            }
        }
        if (idx == -1) throw "should not be possible to find original question!";

        navigate(`/question?id=${idx}`);
    }

    const question_list = questionsClazz.map((e, i) => {
        return <li><button onClick={() => onQuestionClick(e, i)}>Question {i}</button></li>
    })

    return <>
        <ul
            style={{
                position: 'fixed',
                top: '10%',
                left: '10%'
            }}
        >
            {question_list}
        </ul>
    </>
}
