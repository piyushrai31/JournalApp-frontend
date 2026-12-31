import { ArrowRightIcon, StarsIcon } from "lucide-react";
import { useState } from "react";

export default function PromptEntry() {

    const prompts = ['What’s one small thing that made today feel a little brighter?', 'What would you like to make more time for this week?', 'What is something you’ve learned about yourself lately?']
    const [promtIndex, setPromptIndex]= useState(0);

    return (
        <div className="bg-green-800 rounded-xl p-2 m-2">
            <div className="flex flex-row gap-2 py-1">
                <StarsIcon />
                <p>WRITING PROMPT</p>
            </div>
            <div>
                <span className="text-xl font-light">{prompts[promtIndex]}</span>
            </div>
            <div className="flex justify-between py-1 ">
                <button className="flex gap-1">
                    <span className="hover:underline cursor-pointer">Write about it</span>
                    <ArrowRightIcon />
                </button>
                <span className="hover:underline cursor-pointer" onClick={()=> 
                    {
                    if(promtIndex === prompts.length-1){
                        setPromptIndex(0);
                    }
                    else{
                        setPromptIndex(promtIndex+1);
                    }
                    // console.log(promtIndex)
                }}>Next Prompt</span>
            </div>
        </div>
    )
}
