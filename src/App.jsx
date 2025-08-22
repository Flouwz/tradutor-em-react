import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Translator from './components/Translator'

function App() {
  const [startLang, setStartLang] = useState('pt')
  const [endLang, setEndLang] = useState('en')
  return (
    <div className='min-h-screen flex flex-col bg-gray-200'>
      <Header />
      <main className='flex-grow flex items-start justify-center px-4 py-8'>
        <Translator
          startLang={startLang}
          endLang={endLang}
          setStartLang={setStartLang}
          setEndLang={setEndLang}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App
