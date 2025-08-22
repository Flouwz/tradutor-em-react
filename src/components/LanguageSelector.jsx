const LanguageSelector = ({ value, onChange, languages }) => {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className='text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer'>
      {languages.map(lang => (
        <option key={lang.code} value={lang.code}>{lang.name}</option>
      ))}
    </select>
  )
}

export default LanguageSelector
