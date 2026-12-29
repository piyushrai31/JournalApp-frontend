import './App.css'
import JournalEntry from './components/JournalEntry'
import DailyQuotes from './components/DailyQuotes'
import WelcomeCard from './components/WelcomeCard'
import MoodCheckIn from './components/MoodCheckIn'
import Entries from './components/Entries'

function App() {
  const moods = ['Calm', 'Grateful', 'Hopeful', 'Reflective', 'Low']
  return (
    <>
      <WelcomeCard />
      <DailyQuotes quote="Here goes your random quote." />
      <Entries/>
    </>
  )
}

export default App
