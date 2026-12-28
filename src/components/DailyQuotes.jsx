import { Quote } from "lucide-react"

export default function DailyQuotes({ quote }) {
  return (
    <div className="flex">
      <div>
        <Quote className="h-10 w-10 shrink-0 fill-amber-300 text-amber-400" />
      </div>
      <div>
        <p className="text-sm font-bold tracking-wide text-warm-ink uppercase">QUOTE OF THE DAY</p>
        <p>{quote}</p>
      </div>
    </div>
  )
}
