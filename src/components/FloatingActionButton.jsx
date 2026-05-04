export default function FloatingActionButton({ onClick }) {
  return (
    <button 
      onClick={onClick}
      className="fixed bottom-8 right-8 w-14 h-14 bg-emerald-400 rounded-full shadow-lg shadow-emerald-200 text-white flex items-center justify-center text-3xl pb-1 hover:bg-emerald-500 hover:scale-105 transition-all z-40"
    >
      +
    </button>
  );
}
