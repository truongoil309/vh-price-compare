export default function FilterPIC({ pics, selectedPic, onSelectPic }) {
  const selectedPicData = pics.find(p => p.id === selectedPic);

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center gap-2 text-gray-500 font-semibold text-[13px] tracking-wide mb-3">
        <span className="text-gray-400">👤</span> LỌC THEO PIC
      </div>
      <div className="flex flex-wrap gap-2">
        {pics.map((pic) => {
          const isSelected = selectedPic === pic.id;
          
          if (pic.id === 'all') {
            return (
              <button 
                key={pic.id} 
                onClick={() => onSelectPic('all')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-sm font-medium transition-colors ${
                  isSelected 
                    ? 'bg-cyan-400 text-white border-cyan-400 shadow-sm' 
                    : 'bg-cyan-50 text-cyan-500 border-cyan-200 hover:bg-cyan-100'
                }`}
              >
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${isSelected ? 'bg-white text-cyan-500' : 'bg-cyan-400 text-white'}`}>
                  {pic.short}
                </span> 
                {pic.name}
              </button>
            );
          }

          return (
            <button 
              key={pic.id} 
              onClick={() => onSelectPic(pic.id)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                isSelected 
                  ? 'bg-white text-cyan-500 border-cyan-400 shadow-sm' 
                  : 'bg-slate-50 text-gray-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] uppercase font-bold ${
                isSelected ? 'bg-cyan-400 text-white' : 'bg-slate-300 text-white'
              }`}>
                {pic.short}
              </span> 
              {pic.name.split(' ').pop()} <span className={isSelected ? 'text-cyan-300 font-normal' : 'text-gray-400 font-normal'}>({pic.count})</span>
            </button>
          );
        })}
      </div>
      
      {selectedPic !== 'all' && selectedPicData && (
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          <span>Đang lọc:</span>
          <span className="flex items-center gap-1.5 bg-cyan-50 text-cyan-500 px-3 py-1 rounded-md font-medium border border-cyan-100">
            <span>👤</span> {selectedPicData.name}
            <button onClick={() => onSelectPic('all')} className="ml-1 text-cyan-400 hover:text-cyan-600 font-bold">✕</button>
          </span>
        </div>
      )}
    </div>
  );
}
