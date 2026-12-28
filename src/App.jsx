import './App.css'
import JournalEntry from './components/JournalEntry'
import DailyQuotes from './components/DailyQuotes'
import WelcomeCard from './components/WelcomeCard'

function App() {
  const moods = ['Calm', 'Grateful', 'Hopeful', 'Reflective', 'Low']
  return (
    <>
      <WelcomeCard />
      <DailyQuotes quote="Here goes your random quote." />
      <JournalEntry mood="Calm" title="A slower kind of morning" description="I left my phone on the nightstand and made coffee with the window open. For once, the morning felt like it belonged to me." />
      <JournalEntry mood="Grateful" title="The little things lately" description="Fresh flowers on the kitchen table, a call from an old friend, and the way the evening light lands on the walls. I want to remember these." />
    </>
  )
}

export default App
