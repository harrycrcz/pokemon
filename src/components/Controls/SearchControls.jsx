function SearchControls({ inputValue, onSearchChange, selectedType, onTypeChange, allTypes }) {
  return (
    <div className="max-w-6xl mx-auto mb-8 flex flex-col gap-4 md:flex-row md:gap-4">
      <input 
        value={inputValue} 
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search pokémon..."
        className="flex-1 px-4 py-3 text-sm md:text-base rounded-lg border-4 border-black bg-yellow-300 placeholder-gray-600 font-bold focus:outline-none focus:ring-4 focus:ring-red-500"
      />
      <select 
        value={selectedType} 
        onChange={(e) => onTypeChange(e.target.value)}
        className="px-4 py-3 text-sm md:text-base rounded-lg border-4 border-black bg-red-500 text-white font-bold focus:outline-none focus:ring-4 focus:ring-yellow-300"
      >
        <option value="">All types</option> 
        {allTypes.map((type) => <option key={type} value={type}>{type}</option>)}
      </select>
    </div>
  );
}

export default SearchControls