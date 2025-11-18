export function Pagination({ currentPage, totalPages, onPrevious, onNext, isPreviousDisabled, isNextDisabled }) {

  return (
    <div className="max-w-6xl mx-auto flex justify-center items-center gap-4 md:gap-6">
      <button 
        onClick={onPrevious} 
        disabled={isPreviousDisabled}
        className="px-6 py-3 text-sm md:text-base bg-red-500 text-white font-bold rounded-lg border-4 border-black shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg"
      >
        ← PREV
      </button>
      
      <div className="text-white font-bold text-sm md:text-base bg-black bg-opacity-50 px-4 py-2 rounded-lg border-2 border-white">
        Page {currentPage} of {totalPages === 0 ? 1 : totalPages}
      </div>
      
      <button 
        onClick={onNext} 
        disabled={isNextDisabled}
        className="px-6 py-3 text-sm md:text-base bg-yellow-300 text-black font-bold rounded-lg border-4 border-black shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg"
      >
        NEXT →
      </button>
    </div>
  );
}