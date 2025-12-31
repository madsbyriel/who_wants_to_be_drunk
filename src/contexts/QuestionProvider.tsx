import { createContext, useContext, type ReactNode } from "react";

const QuestionContext = createContext<undefined | QuestionService>(undefined)

export interface QuestionService {
    questions: () => Question[];
    clazz1: () => Question[];
    clazz2: () => Question[];
    clazz3: () => Question[];
    clazz4: () => Question[];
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
    children: ReactNode;
}

export default function QuestionProvider({ children }: QuestionProviderProps): ReactNode {
    const questions: Question[] = questionObjects.map(e => {
        return {
            question: () => e.question,
            answer: () => e.answer,
            a: () => e.a,
            b: () => e.b,
            c: () => e.c,
            d: () => e.d,
            clazz: () => e.clazz,
        }
    });

    let non_unique = questions
        .some((e1, i1) => 
              questions.some((e2, i2) => 
                    e2.question() == e1.question() && i1 != i2));

    // Uniqueness enforced due to search
    if (non_unique) throw "all questions not unique!";

    const questionsClazz1 = questions.filter(e => e.clazz() == 1);
    const questionsClazz2 = questions.filter(e => e.clazz() == 2);
    const questionsClazz3 = questions.filter(e => e.clazz() == 3);
    const questionsClazz4 = questions.filter(e => e.clazz() == 4);
    const questionService: QuestionService = {
        questions: () => questions,
        clazz1: () => questionsClazz1,
        clazz2: () => questionsClazz2,
        clazz3: () => questionsClazz3,
        clazz4: () => questionsClazz4,
    };

    return <QuestionContext.Provider value={questionService}>
        {children}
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

const questionObjects: QuestionObject[] = [
    // Some class 1's
    {
        question: "Hvilken drink har hovedingredienserne vodka, Kahlua og mælk?",
        a: "Vodka Juice",
        b: "Vodka Redbull",
        c: "Vodka Icetea",
        d: "White Russian",
        answer: 'd',
        clazz: 1
    },
    {
        question: "Hvad står den verdensomspændende musikgenre 'WGB' for?",
        a: "White Girl Blues",
        b: "Wild Guitar Blues",
        c: "White Girl Bangers",
        d: "Warehouse Garage Band",
        answer: 'b',
        clazz: 1
    },
    {
        question: "Hvilken Boulders er den bedste?",
        a: "Syd",
        b: "Centrum",
        c: "Nord",
        d: "Hende Mads & Emil arbejdede med på kvadrat",
        answer: 'c',
        clazz: 1
    },
    {
        question: "Hvornår faldt Berlin muren?",
        a: "1978",
        b: "1989",
        c: "1979",
        d: "1945",
        answer: 'b',
        clazz: 1
    },
    {
        question: "Hvornår respirerer man?",
        a: "8-16",
        b: "I dagtimerne",
        c: "Når man sover",
        d: "Hele tiden",
        answer: 'd',
        clazz: 1
    },
    {
        question: "Hvad er det største ben i Mikkels krop?",
        a: "Lårbenet",
        b: "Skinnebenet",
        c: " (^_~) ",
        d: "Hoftebenet",
        answer: 'a',
        clazz: 1
    },

    // Some class 2's
    {
        question: "Hvilken planet er den største i solsystemet?",
        a: "Jupiter",
        b: "Saturn",
        c: "Uranus",
        d: "Neptun",
        answer: 'a',
        clazz: 2
    },
    {
        question: "I hvilket spil optræder Døll?",
        a: "Hugo",
        b: "Junglebogen",
        c: "Nitropolis",
        d: "Batman",
        answer: 'd',
        clazz: 2
    },
    {
        question: "Hvilken Boulders er den største?",
        a: "Syd",
        b: "Centrum",
        c: "Nord",
        d: "Hende Mads & Emil arbejdede med på kvadrat",
        answer: 'd',
        clazz: 2
    },
    {
        question: "I en hændelse involverende en overnatning i bil, hvad skulle der ikke ud af Emil?",
        a: "Et pop",
        b: "Et pip",
        c: "Snorken",
        d: "Revl og krat",
        answer: 'b',
        clazz: 2
    },
    {
        question: "Igennem tiden, hvilke steder har Karl sagt han er fra?",
        a: "Grønland",
        b: "Aarhus",
        c: "Mols",
        d: "Alle mulighederne",
        answer: 'd',
        clazz: 2
    },
    {
        question: "Hvad har Axel en tendens til at blive når han er fuld?",
        a: "Basic white bitch",
        b: "Meget selvbevidst",
        c: "Nærig",
        d: "Pop-punk emo boy",
        answer: 'd',
        clazz: 2
    },
    {
        question: "Hvilket metal er grundstoffet Au?",
        a: "Sølv",
        b: "Platin",
        c: "Guld",
        d: "Aluminium",
        answer: 'c',
        clazz: 2
    },
    {
        question: "Hvem har brugt flest liv?",
        a: "Mads",
        b: "Karl",
        c: "Molly",
        d: "Emil",
        answer: 'd',
        clazz: 2
    },
    {
        question: "På hvad var Alfred Nobel tildelt et patent fra USA?",
        a: "Sennepsgas",
        b: "Blåsyre",
        c: "Dynamit",
        d: "Nitroglycerin",
        answer: 'c',
        clazz: 2
    },
    {
        question: "Hvad kan man ikke tåle, hvis man lider af sygdommen cøliaki?",
        a: "Gluten",
        b: "Laktose",
        c: "Jordnødder",
        d: "Peanuts",
        answer: 'a',
        clazz: 2
    },
    {
        question: "Hvad er oversættelsen af det franske ord 'poisson'?",
        a: "Gift",
        b: "Fisk",
        c: "Okse",
        d: "Kalv",
        answer: 'b',
        clazz: 2
    },

    // Some class 3's
    {
        question: "I computer-verdenen, hvad står API for?",
        a: "Application Processing Interface",
        b: "Advanced Process Integration",
        c: "Application Programming Interface",
        d: "Advanced Programming Instruction",
        answer: 'c',
        clazz: 3
    },
    {
        question: "Hvilket ocean er det største?",
        a: "Atlanterhavet",
        b: "Polhavet",
        c: "Det Indiske Ocean",
        d: "Stillehavet",
        answer: 'b',
        clazz: 3
    },
    {
        question: "Cirka hvor mange millioner km væk er solen fra jorden?",
        a: "150",
        b: "9.8",
        c: "1230",
        d: "638",
        answer: 'a',
        clazz: 3
    },
    {
        question: "Hvilket insekt gav os navnet 'software bug'?",
        a: "Intet insekt",
        b: "Natsværmer",
        c: "Guldsmed",
        d: "Kakerlak",
        answer: 'b',
        clazz: 3
    },
    {
        question: "Hvilken monster er bedst?",
        a: "Mango Loco",
        b: "The Doctor",
        c: "Lewis Hamilton",
        d: "Den klassiske",
        answer: 'c',
        clazz: 3
    },
    {
        question: "Hvem er alpha, beta og gamma?",
        a: "Nanna, Cecilie og Emilie",
        b: "Anna, Bella, Gertrud",
        c: "Cecilie, Emilia og Nanna",
        d: "Jeg ved ikke hvad de hedder",
        answer: 'd',
        clazz: 3
    },
    {
        question: "Hvor mange piger skal jeg score i aften?",
        a: "0",
        b: "1",
        c: "10",
        d: "100",
        answer: 'a',
        clazz: 3
    },
    {
        question: "Hvad brugte jeg primært min morgen på?",
        a: "Gøre mig ren og pæn",
        b: "Skide",
        c: "Lave Quiz",
        d: "Gå tur",
        answer: 'a',
        clazz: 3
    },

    // Clazz 4's
    {
        question: "Hvor mange piger går på Aalborg Datalogi 7. Semester",
        a: "1",
        b: "2",
        c: "5",
        d: "6",
        answer: 'b',
        clazz: 4
    },
    {
        question: "Hvor mange nationalparker er der i Danmark?",
        a: "5",
        b: "6",
        c: "7",
        d: "8",
        answer: 'a',
        clazz: 4
    },
    {
        question: "I programmering, hvad er den primære årsag for at have et typesystem?",
        a: "For at reducere hukommelsesbrug",
        b: "Hurtigere udvikling",
        c: "Hjælpe kompilationsprocessen",
        d: "Reducering af fejl",
        answer: 'a',
        clazz: 4
    },
    {
        question: "I hvilken by spiller klokkerne hver dag middelaldermelodien 'In vernalis temoporis'?",
        a: "Aalborg",
        b: "Aarhus",
        c: "København",
        d: "Odense",
        answer: 'b',
        clazz: 4
    },
    {
        question: "Ca. hvornår blev Ebeltoft grundlagt?",
        a: "1200",
        b: "1500",
        c: "1600",
        d: "1700",
        answer: 'a',
        clazz: 4
    },
    {
        question: "Til hvilken anime vågnede Mads og Emil op til, efter en tur i byen, og med en booster i hånden?",
        a: "Reborn as a Cat",
        b: "Bocchi the Rock",
        c: "Death Note",
        d: "Sekiro: Shadows die twice",
        answer: 'c',
        clazz: 4
    },
    {
        question: "Hvilen er ikke en titel på en anime?",
        a: "Li'l Miss Vampire Can't Suck Right",
        b: "Reborn as a Vending Machine, I Now Wander the Dungeon",
        c: "My Gift Lvl 9999 Unlimited Gacha: Backstabbed in a Backwater Dungeon, I'm Out for Revenge!",
        d: "That Time I Died and Woke Up as a Sentient Parking Meter with MAX Level Stats",
        answer: 'd',
        clazz: 4
    },
]
