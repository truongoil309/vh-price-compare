export default function RouteInfo({ from, to, distance, pic, reports, prices }) {
  return (
    <div className="p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between hover:bg-slate-50 transition-colors gap-4 group">
      <div className="flex-1 min-w-[300px]">
        <div className="flex items-center gap-2.5 font-semibold text-gray-700 mb-2">
          <span className="text-pink-500 text-lg group-hover:scale-110 transition-transform">📍</span> 
          <span>{from}</span>
          <span className="text-gray-300 font-normal">→</span>
          <span>{to}</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-500 pl-7">
          <div className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-md font-medium text-slate-600">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            {distance}
          </div>
          <div className="flex items-center gap-1.5 bg-blue-50 px-2.5 py-1 rounded-md text-slate-600 font-medium border border-blue-100">
            <span className="text-blue-500">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </span> 
            <span className="text-blue-600 font-bold">{pic}</span> {reports} báo cáo
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-3 pl-7 xl:pl-0 overflow-x-auto pb-2 xl:pb-0">
        {prices.map((price, i) => {
          const isCyan = price.color === 'cyan';
          const bgClass = price.highlight 
            ? isCyan ? 'bg-cyan-50 text-cyan-500 border-cyan-200 shadow-sm' : 'bg-emerald-50 text-emerald-500 border-emerald-200 shadow-sm'
            : isCyan ? 'bg-white text-cyan-400 border-slate-200' : 'bg-white text-emerald-400 border-slate-200';
            
          const dotClass = isCyan ? 'bg-cyan-400' : 'bg-emerald-500';
          
          return (
            <div key={i} className={`flex items-center gap-2 px-4 py-2 rounded-full border font-bold text-[13px] min-w-[110px] justify-center transition-all ${bgClass} hover:shadow-md`}>
              <span className={`w-2 h-2 rounded-full ${dotClass} shadow-sm`}></span>
              {price.val}
            </div>
          );
        })}
      </div>
    </div>
  );
}
