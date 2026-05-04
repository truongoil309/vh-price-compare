export default function PriceCard({
  provider, tag, tagColor, index, time, date, price, perKm, colorTheme, active, comparePrice1, compareName1, comparePrice2, compareName2
}) {
  const isCyan = colorTheme === 'cyan';
  const borderColor = isCyan ? 'border-cyan-400' : 'border-emerald-400';
  const shadowColor = isCyan ? 'shadow-cyan-100' : 'shadow-emerald-100';
  const dotColor = isCyan ? 'bg-cyan-400' : 'bg-emerald-500';
  const priceColor = isCyan ? 'text-cyan-400' : 'text-emerald-500';
  const indexBgColor = index === 1 ? 'bg-amber-400' : index === 2 ? 'bg-slate-400' : 'bg-amber-700';

  const calculateDiff = (current, compareTo) => {
    if (!current || !compareTo) return null;
    if (current === compareTo) return { text: '— bằng nhau', class: 'text-gray-500 bg-gray-50 border-gray-100' };
    
    const diff = current - compareTo;
    const percent = (Math.abs(diff) / compareTo * 100).toFixed(1);
    
    // If current is cheaper (negative diff), it's a good thing usually (green). If more expensive, red.
    if (diff > 0) {
      return { text: `▲ ${percent}%`, class: 'text-red-500 bg-white border-red-100' };
    } else {
      return { text: `▼ ${percent}%`, class: 'text-emerald-500 bg-white border-emerald-100' };
    }
  };

  const comp1 = calculateDiff(price, comparePrice1);
  const comp2 = calculateDiff(price, comparePrice2);
  
  // Format price
  const formattedPrice = price ? price.toLocaleString('vi-VN') : '0';

  return (
    <div className={`flex-1 bg-white rounded-2xl p-5 border-2 ${active ? borderColor : 'border-gray-200'} ${active ? `shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] ${shadowColor}` : 'shadow-sm'} relative hover:-translate-y-1 transition-transform duration-300 cursor-pointer`}>
      <div className={`absolute -top-3 -right-3 w-7 h-7 rounded-full ${indexBgColor} text-white flex items-center justify-center font-bold text-sm border-2 border-white shadow-sm`}>
        {index}
      </div>
      
      <div className="flex items-start gap-3 mb-6">
        <div className={`w-5 h-5 rounded-full mt-1.5 flex items-center justify-center shadow-inner`}>
            <div className={`w-full h-full rounded-full ${dotColor}`}></div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-lg text-gray-800">{provider}</h3>
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${tagColor}`}>
              {tag}
            </span>
          </div>
          <div className="text-gray-400 text-xs flex items-center gap-1 mt-1 font-medium">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {time} - {date}
          </div>
        </div>
      </div>
      
      <div className="flex items-end justify-between mb-6">
        <div className={`text-4xl font-bold tracking-tight ${priceColor}`}>
          {formattedPrice}<span className="text-[28px] align-top underline decoration-2 underline-offset-4 ml-0.5">đ</span>
        </div>
        <div className="text-right bg-slate-50 px-2 py-1.5 rounded-lg border border-slate-100">
          <div className={`text-sm font-bold ${priceColor}`}>{perKm}đ</div>
          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">per km</div>
        </div>
      </div>
      
      <div className="space-y-2.5 pt-4 border-t border-gray-50">
        {comp1 && (
          <div className="flex items-center justify-between text-[13px]">
            <div className="text-gray-400 flex items-center gap-1 font-medium">
              <span>so với</span>
              <span className="font-semibold text-gray-600 flex items-center gap-1.5 ml-1">
                <span className={`w-2.5 h-2.5 rounded-full ${compareName1 === 'Xanh SM' ? 'bg-cyan-400' : 'bg-emerald-500'}`}></span> {compareName1}
              </span>
            </div>
            <div className={`font-bold flex items-center gap-1 px-2 py-0.5 rounded shadow-sm border ${comp1.class}`}>
              {comp1.text}
            </div>
          </div>
        )}
        {comp2 && (
          <div className="flex items-center justify-between text-[13px]">
            <div className="text-gray-400 flex items-center gap-1 font-medium">
              <span>so với</span>
              <span className="font-semibold text-gray-600 flex items-center gap-1.5 ml-1">
                <span className={`w-2.5 h-2.5 rounded-full ${compareName2 === 'Xanh SM' ? 'bg-cyan-400' : 'bg-emerald-500'}`}></span> {compareName2}
              </span>
            </div>
            <div className={`font-bold flex items-center gap-1 px-2 py-0.5 rounded shadow-sm border ${comp2.class}`}>
              {comp2.text}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
