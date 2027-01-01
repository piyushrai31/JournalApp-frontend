import './App.css'
import DailyQuotesAndLocation from './components/DailyQuotesAndLocation'
import WelcomeCard from './components/WelcomeCard'
import Entries from './components/Entries'
import Navbar from './components/Navbar'
import SideBar from './components/SideBar'
import FormComp from './components/FormComp'

function App() {
  const moods = ['Calm', 'Grateful', 'Hopeful', 'Reflective', 'Low']
  return (
    <div className="flex">
      {/* <div className="bg-green-800 w-full h-200" >
        <SideBar/>
      </div>
      <div className="bg-green-950 w-full h-full">
        <Navbar />
        <WelcomeCard />
        <DailyQuotesAndLocation quote="Here goes your random quote." />
        <Entries />
      </div> */}
      <FormComp mood={moods[0]}/>
    </div>
  )
}

export default App
