import { BookTextIcon, Leaf, Lock, Moon, Star, SunMedium } from "lucide-react";
import { useState } from "react";

export default function SideBar() {

    const [dark, setDark] = useState(false);

    return (
        <div className="">
            <div className="border-b-2 border-white">
                <div className="flex flex-row gap-1 justify-center p-2">
                    <Leaf className="bg-green-200 rounded-xl" />
                    <div>
                        <p className="text-2xl font-bold text-white">Stillleaf.</p>
                        <p>A quiet journal</p>
                    </div>
                    <button
                    onClick={()=>
                        setDark(!dark)
                    }>
                        {dark ? <Moon className="bg-green-200 rounded-xl" /> : <SunMedium className="bg-green-200 rounded-xl" />}
                    </button>
                </div>
                <div className="">
                    <p className="text-white">
                        Workspace
                    </p>
                    <div>
                        <div className="flex flex-row text-white gap-1">
                            <BookTextIcon />
                            <button>
                                My Journal
                            </button>
                        </div>
                        <div className="flex flex-row text-white gap-1">
                            <Star />
                            <button>
                                Favorites
                            </button>
                        </div>

                    </div>
                </div>
            </div>
            <div className="">
                <div className="flex flex-row gap-1">
                    <Lock />
                    <div>
                        <p>Demo workspace</p>
                        <p>Sample Entries</p>
                    </div>
                </div>
                <button>
                    Sign in
                </button>
            </div>
        </div>
    )
}
