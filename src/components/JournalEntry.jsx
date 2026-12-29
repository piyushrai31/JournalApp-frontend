import { Calendar, Star, StarCheck } from 'lucide-react';
import { useState } from 'react';


export default function JournalEntry({ mood, title, description }) {

    const [selected, setSelected] = useState(false);
    const moodStyle = {
        Calm: 'bg-[#e5edde] text-[#36563c] dark:bg-[#324a39] dark:text-[#d1e8ca]',
        Grateful: 'bg-[#f4eacb] text-[#634e27] dark:bg-[#514329] dark:text-[#f5dfaf]',
        Hopeful: 'bg-[#eadff0] text-[#5d4169] dark:bg-[#493853] dark:text-[#ebd6f1]',
        Reflective: 'bg-[#e3e9ee] text-[#3f5463] dark:bg-[#334653] dark:text-[#d4e6f4]',
        Low: 'bg-[#efdfdf] text-[#723f43] dark:bg-[#51363b] dark:text-[#f7d7dc]',
    }

    return (
        <>
            <div className="border-1 border-s-5 rounded-xl p-3 bg-white w-200 m-10 hover:border-amber-200">
                <div className="flex flex-wrap items-start justify-center gap-x-3 gap-y-1">
                    <div className="flex min-w-[min(100%,12rem)] flex-1 items-start gap-3">
                        <Calendar className="text-black-600" />
                        <div>December 27, 2026</div>
                        <div className={`${moodStyle[mood]} rounded-xl px-2`}>{mood}</div>
                    </div>
                    <div onClick={() => setSelected((selected) => !selected)} className="">
                        {selected ? <Star className="fill-amber-300 text-amber-400 hover:bg-cyan-300 rounded-xl" /> : <Star className="text-black-600 hover:bg-cyan-300 rounded-xl" />}

                    </div>
                </div>
                <div>{title}</div>
                <div>{description}</div>
            </div>
            {/* <div className="relative max-w-[59%] max-sm:max-w-none">
                <p className="mb-4 flex items-center gap-2 text-sm font-bold tracking-[.09em] text-sage-ink uppercase"></p>
                <h1 className="font-serif text-4xl leading-tight tracking-[-.055em] sm:text-5xl xl:text-[56px]">A moment for <em className="text-[#456346] dark:text-sage-ink">you.</em></h1>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#435445] dark:text-ink">Make space for your thoughts, the small joys, and everything in between.</p>
                <button className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg font-bold text-[#315038] underline-offset-4 hover:underline dark:text-sage-ink">Start writing </button>
            </div> */}
        </>
    )
}
