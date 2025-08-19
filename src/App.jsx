import { useState, useEffect } from 'react'

const languages = [
  { code: 'en', name: "Inglês" },
  { code: 'es', name: "Espanhol" },
  { code: 'pt', name: "Português" },
  { code: 'fr', name: "Francês" },
  { code: 'it', name: "Italiano" }
]

function App() {
  const [startLang, setStartLang] = useState('pt')
  const [endLang, setEndLang] = useState('en')
  const [sourceText, setSourceText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [translatedText, setTranslatedText] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if(sourceText.trim() === ''){
      return;
    }

    const delay = setTimeout(() => {
      translate()
    }, 500)

    return () => clearTimeout(delay)
  }, [sourceText, endLang, startLang])

  const translate = async () => {
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch(`https://api.mymemory.translated.net/get?q=${sourceText}&langpair=${startLang}|${endLang}`)

      if (!response.ok) {
        throw new Error(`HTTP ERROR: ${response.status}`)
      }
      const data = await response.json()
      setTranslatedText(data.responseData.translatedText)
    } catch (err) {
      setError(`Erro ao traduzir: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const swapTranslate = () => {
    setStartLang(endLang)
    setEndLang(startLang)
    setSourceText(translatedText)
    setTranslatedText(sourceText)
  }

  return (
    <div className='min-h-screen flex flex-col bg-gray-200'>
      <header className='bg-white shadow-sm'>
        <div className='max-w-5xl mx-auto px-4 py-3 flex items-center'>
          <img className='h-18 px-4 py-3' src='src/assets/react.svg'></img>
          <h1 className='text-gray-700 text-2xl font-semibold'>Tradutor React</h1>
        </div>
      </header>

      <main className='flex-grow flex items-start justify-center px-4 py-8'>
        <div className='w-full max-w-5xl bg-white rounded-lg shadow-md overflow-hidden'>
          <div className='flex items-center justify-between p-4 border-b border-gray-300'>
            <select value={startLang} onChange={event => setStartLang(event.target.value)} className='text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer'>
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
            <button onClick={swapTranslate} className='p-2 rounded-full hover:bg-gray-100 outline-none cursor-pointer'>
              <svg
                className="w-5 h-5 text-headerColor"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                />
              </svg>
            </button>

            <select value={endLang} onChange={event => setEndLang(event.target.value)} className='text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer'>
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2'>
            <div className='p-4'>
              <textarea
                value={sourceText}
                onChange={event => setSourceText(event.target.value)}
                placeholder='Texto à ser traduzido...'
                className='w-full h-40 text-lg text-gray-800 bg-transparent resize-none border-none outline-none'>
              </textarea>
            </div>
            <div className='p-4 relative bg-gray-100 border-gray-200'>
              {isLoading ? (
                <div className='absolute inset-0 flex items-center justify-center'>
                  <div className='animate-spin rounded-full h-8 w-8 border-t-2 border-gray-900'></div>
                </div>
              ) : (
                <p className='text-lg text-gray-700'>{translatedText}</p>
              )}
            </div>
          </div>

          {startLang == endLang ? (
            <div className='p-4 bg-red-100 border-t border-red-300 text-red-700'>
              <p>É necessário que as duas linguas sejam diferentes</p>
            </div>
          ) : null}

          {error && (
            <div className='p-4 bg-red-100 border-t border-red-300 text-red-700'>
              {error}
            </div>
          )}
          
        </div>
      </main>

      <footer className='bg-white shadow-sm'>
        <div className='max-w-5xl mx-auto px-4 py-3 flex items-center'>
          <h3 className='text-gray-500 text-xl font-semibold'>Tradutor simples com &copy; MyMemory API</h3>
        </div>
      </footer>

    </div>
  )
}

export default App

