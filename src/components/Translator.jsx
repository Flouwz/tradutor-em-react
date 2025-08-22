import { useState, useEffect } from 'react'
import LanguageSelector from './LanguageSelector'
import SwapButton from './SwapButton'
import Loader from './Loader'

const languages = [
  { code: 'en', name: "Inglês" },
  { code: 'es', name: "Espanhol" },
  { code: 'pt', name: "Português" },
  { code: 'fr', name: "Francês" },
  { code: 'it', name: "Italiano" }
]

const Translator = ({ startLang, endLang, setStartLang, setEndLang }) => {
  const [sourceText, setSourceText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!sourceText.trim()) return
    const delay = setTimeout(() => translate(), 500)
    return () => clearTimeout(delay)
  }, [sourceText, startLang, endLang])

  const translate = async () => {
    setIsLoading(true)
    setError('')
    try {
      const response = await fetch(`https://api.mymemory.translated.net/get?q=${sourceText}&langpair=${startLang}|${endLang}`)
      if (!response.ok) throw new Error(`HTTP ERROR: ${response.status}`)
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
    <div className='w-full max-w-5xl bg-white rounded-lg shadow-md overflow-hidden'>
      <div className='flex items-center justify-between p-4 border-b border-gray-300'>
        <LanguageSelector value={startLang} onChange={setStartLang} languages={languages} />
        <SwapButton onClick={swapTranslate} />
        <LanguageSelector value={endLang} onChange={setEndLang} languages={languages} />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2'>
        <div className='p-4'>
          <textarea
            value={sourceText}
            onChange={e => setSourceText(e.target.value)}
            placeholder='Texto à ser traduzido...'
            className='w-full h-40 text-lg text-gray-800 bg-transparent resize-none border-none outline-none'>
          </textarea>
        </div>
        <div className='p-4 relative bg-gray-100 border-gray-200'>
          {isLoading ? <Loader /> : <p className='text-lg text-gray-700'>{translatedText}</p>}
        </div>
      </div>

      {startLang === endLang && (
        <div className='p-4 bg-red-100 border-t border-red-300 text-red-700'>
          <p>É necessário que as duas linguas sejam diferentes</p>
        </div>
      )}

      {error && (
        <div className='p-4 bg-red-100 border-t border-red-300 text-red-700'>
          {error}
        </div>
      )}
    </div>
  )
}

export default Translator
