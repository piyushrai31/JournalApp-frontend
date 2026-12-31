import { Quote, CloudSunRainIcon, LocationEditIcon } from "lucide-react"

export default function DailyQuotesAndLocation({ quote }) {
  return (
    <div className="flex justify-between">
      <div className="bg-amber-900 flex border m-1 rounded-xl">
        <div className="bg-amber-500 rounded-3xl py-1 m-1 ">
          <Quote className="h-8 w-8 shrink-0 text-amber-700" />
        </div>
        <div>
          <p className="text-sm font-bold tracking-wide text-warm-ink uppercase">QUOTE OF THE DAY</p>
          <p>{quote}</p>
        </div>
      </div>
      <div className="flex flex-row justify-around bg-green-800 border m-1 rounded-xl">
        <div className="flex flex-row my-2">
          <div className="bg-amber-100 rounded-3xl p-1">
            <CloudSunRainIcon className="h-8 w-8 shrink-0 text-amber-400" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-wide text-warm-ink uppercase">Local weather</p>
            <p>Share your approximate location with Open-Meteo for current conditions.</p>
          </div>
        </div>
        <div className="bg-green-200 rounded-2xl my-2 flex flex-row py-2 gap-2">
          <div>
            <LocationEditIcon />
          </div>
          <div>
            <button>
              Use Location
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
