import { Cross, X } from "lucide-react";
import Headings from "./utils/Headings";

export default function FormComp({ mood, date, entryType }) {
    return (
        <form className="border border-green-300 bg-green-700 rounded-xl p-2">
            <div className="flex flex-row justify-between">
                <p className="text-white text-2xl ">New journal entry</p>
                <X className="text-white hover:bg-green-200 rounded" />
            </div>
            <div>
                <Headings heading="Title" />
                <input className="border rounded" type="text" placeholder="Give this moment a name" />
            </div>
            <div className="flex flex-row gap-10">
                <div>
                    <Headings heading="Date" />
                    <input className="border rounded" type="date" value={date} />
                </div>
                <div>
                    <Headings heading="Mood" />
                    <input className="border rounded" type="text" value={mood} />
                </div>
            </div>
            <div>
                <Headings heading="Your Thoughts" />
                <textarea rows={4} cols={60} className="border rounded" type="text" placeholder="What's on your mind?" />

            </div>
            <div className="flex flex-row justify-end gap-2">
                <button className="border rounded p-1">
                    Cancel
                </button>
                <button className="border rounded p-1">
                    Save Entry
                </button>
            </div>
        </form>
    )
}
