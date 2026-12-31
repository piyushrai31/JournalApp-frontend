import { ArrowRight, Calendar } from "lucide-react";
import { useState } from "react";

function Botanical() {
  return <svg viewBox="0 0 370 245" aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 hidden h-50 w-[40%] sm:block dark:opacity-45">
    <circle cx="246" cy="125" r="91" fill="#d1dfc4" />
    <circle cx="246" cy="125" r="104" fill="none" stroke="#b1c3a5" strokeDasharray="2 6" />
    <g fill="#a3b796" stroke="#526d50" strokeWidth="1.25" strokeLinejoin="round">
      <path d="M224 192c-18-34-46-43-66-38 11 25 40 39 66 38Z" /><path d="M237 166c-7-37-32-58-60-59 6 31 29 53 60 59Z" />
      <path d="M249 137c-1-34-16-57-42-64-1 27 17 51 42 64Z" /><path d="M260 109c-8-24-4-49 15-66 9 23 4 49-15 66Z" />
      <path d="M250 140c15-27 37-39 62-35-13 25-35 38-62 35Z" /><path d="M238 169c22-24 46-29 71-20-18 23-44 27-71 20Z" />
      <path d="M221 198c23-19 51-20 72-8-20 18-49 20-72 8Z" />
    </g>
    <g fill="none" stroke="#526d50" strokeWidth="1.3" strokeLinecap="round"><path d="M195 232c39-37 63-94 75-163M225 192l-54-30m67 6-49-49m61 21-34-53m34 54 49-30m-61 59 58-16m-75 44 57-6" /><path d="M142 73v16m-8-8h16m161-18v16m-8-8h16m-165 132v10m-5-5h10" /></g>
    <g fill="#78936e"><circle cx="177" cy="54" r="3" /><circle cx="320" cy="186" r="3" /><circle cx="137" cy="128" r="2" /></g>
  </svg>
}


export default function WelcomeCard() {

    const d = new Date();
    const month = d.getUTCMonth() + 1;
    const [date, setDate] = useState();

    return (
        <div className="bg-green-800 rounded-xl m-1 p-2 relative">
            <div>
                <Botanical/>
            </div>
            <div>
                <div className="flex flex-wrap gap-2 text-green-600">
                    <Calendar />
                    {d.getDate() + " " + month + " " + d.getFullYear()}
                </div>
                <h1 className="font-serif text-4xl leading-tight tracking-[-.055em] sm:text-5xl xl:text-[56px]">A moment for <em className="text-[#456346] dark:text-sage-ink">you.</em></h1>

                <div>Make space for your thoughts, the small joys, and everything in between.</div>
                <div className="flex gap-1 p-1">
                    <button>Start Writing</button>
                    <ArrowRight/>
                </div>
            </div>
        </div>
    )
}
