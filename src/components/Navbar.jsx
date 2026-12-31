import { ArrowBigRightDash, BookTextIcon, Plus } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex flex-row justify-between p-3 border-b border-amber-50 mx-2">
        <div className="flex flex-row gap-1 py-2 text-white">
            <BookTextIcon/>
            <p>Your workspace</p>
            <ArrowBigRightDash/>
            <p>My Journal</p>
        </div>
        <div className="flex bg-green-200 rounded-xl p-2">
            <Plus/>
            <button>
                New Entry
            </button>
        </div>
    </div>
  )
}
