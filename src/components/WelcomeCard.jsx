import { Calendar } from "lucide-react";
import { useState } from "react";


export default function WelcomeCard() {

    const d = new Date();
    const month = d.getUTCMonth() + 1;
    const [date, setDate] = useState();

    return (
        <div className="bg-green-800 rounded-xl">
            <div>
                <div className="flex flex-wrap gap-2 text-green-600">
                    <Calendar />
                    {d.getDate() + " " + month + " " + d.getFullYear()}
                </div>
                <h1 className="font-serif text-4xl leading-tight tracking-[-.055em] sm:text-5xl xl:text-[56px]">A moment for <em className="text-[#456346] dark:text-sage-ink">you.</em></h1>

                <div>Make space for your thoughts, the small joys, and everything in between.</div>
                <div>
                    <button>Start Writing</button>
                </div>
            </div>
            <div>
                Image
            </div>
        </div>
    )
}
