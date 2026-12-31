import { SmileIcon } from "lucide-react";


export default function MoodCheckIn() {

    const moods = ['Calm', 'Grateful', 'Hopeful', 'Reflective', 'Low']
    const moodStyle = {
        Calm: 'bg-[#e5edde] text-[#36563c] dark:bg-[#324a39] dark:text-[#d1e8ca]',
        Grateful: 'bg-[#f4eacb] text-[#634e27] dark:bg-[#514329] dark:text-[#f5dfaf]',
        Hopeful: 'bg-[#eadff0] text-[#5d4169] dark:bg-[#493853] dark:text-[#ebd6f1]',
        Reflective: 'bg-[#e3e9ee] text-[#3f5463] dark:bg-[#334653] dark:text-[#d4e6f4]',
        Low: 'bg-[#efdfdf] text-[#723f43] dark:bg-[#51363b] dark:text-[#f7d7dc]',
    }

    return (
        <div className="bg-yellow-900 rounded-xl p-2 m-2">
            <div>
                <div className="flex flex-row gap-1 py-1">
                    <SmileIcon />
                    <p>MOOD CHECK IN</p>
                </div>
                <div>
                    <h2 className="text-xl py-1">How are you feeling?</h2>
                </div>
            </div>
            <div className="flex flew-row py-1">
                {moods.map(mood =>
                   <p className={`${moodStyle[mood]} rounded-xl m-1 px-2 hover:ring-1`}>{mood}</p>
                )}
                {/* <p className={`${moodStyle["Calm"]} rounded-xl m-0.5 px-2 hover:ring-1`} >Calm</p>
                <p className={`${moodStyle["Grateful"]} rounded-xl m-0.5 px-2 hover:ring-1`}>Grateful</p>
                <p className={`${moodStyle["Hopeful"]} rounded-xl px-2 m-0.5 hover:ring-1`}>Hopeful</p>
                <p className={`${moodStyle["Reflective"]} rounded-xl m-0.5 px-2 hover:ring-1`}>Reflective</p>
                <p className={`${moodStyle["Low"]} rounded-xl px-2 m-0.5 hover:ring-1`}>Low</p> */}
            </div>
        </div >
    )
}
