const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
        <img
          src="src/assets/react.svg"
          alt="Logo"
          className="h-12 w-12"
        />
        <h1 className="text-gray-900 text-2xl md:text-3xl font-bold font-poppins">
          Tradutor React
        </h1>
      </div>
    </header>
  )
}

export default Header
