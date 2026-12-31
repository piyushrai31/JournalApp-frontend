import { useState } from "react";
import JournalEntry from "./JournalEntry";
import MoodCheckIn from "./MoodCheckIn";
import PromptEntry from "./PromptEntry";

export default function Entries() {

  const entries = [
    {
      mood: "Calm", title: "A slower kind of morning", description: "I left my phone on the nightstand and made coffee with the window open. For once, the morning felt like it belonged to me."
    },
    {
      mood: "Grateful", title: "The little things lately", description: "Fresh flowers on the kitchen table, a call from an old friend, and the way the evening light lands on the walls. I want to remember these."
    },
    {
      mood: "Grateful", title: "The little things lately", description: "Fresh flowers on the kitchen table, a call from an old friend, and the way the evening light lands on the walls. I want to remember these."
    },
  ]
  const stars = {
    one: false,
    two: false,
    three: false
  }

  return (
    <div className="flex flex-row justify-between p-1 m-1">
      <div>
        <div className="flex flex-row justify-between">
          <div>
            <p className="text-2xl text-white font-bold">Journal Entries</p>
            <p className="text-white">Entries Count: {entries.length}</p>
          </div>
          <div>
            <span className="mx-2 text-white">Search Entries</span>
            <span className="text-white">All moods</span>
          </div>
        </div>
        <div>
          {
            entries.map(entry => (
              <JournalEntry mood={entry.mood} title={entry.title} description={entry.description} />
            ))
          }
        </div>
      </div>
      <div>
        <PromptEntry/>
        <MoodCheckIn/>
      </div>
    </div>
  )
}


