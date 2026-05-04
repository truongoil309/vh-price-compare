import RouteInfo from './RouteInfo';

export default function HistoryTable({ routes, picName }) {
  const headerText = picName === 'Tất cả PIC' ? 'TẤT CẢ ĐIỂM POI CÓ BÁO CÁO' : `POI CỦA ${picName.toUpperCase()}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-12">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-2 text-gray-500 font-bold text-xs uppercase tracking-wider">
          <span className="text-red-400 text-base">📍</span> {headerText}
        </div>
        <div className="text-cyan-500 font-semibold text-sm bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100">{routes.length} tuyến</div>
      </div>
      <div className="divide-y divide-gray-100 bg-white">
        {routes.length > 0 ? (
          routes.map((route) => {
            const prices = [
              { val: `${route.prices.xanhSM.toLocaleString('vi-VN')}đ`, highlight: false, color: 'cyan' },
              { val: `${route.prices.grab.toLocaleString('vi-VN')}đ`, highlight: false, color: 'emerald' },
              { val: `${route.prices.grabEV.toLocaleString('vi-VN')}đ`, highlight: false, color: 'emerald' }
            ];
            
            // Find min to highlight
            const minPrice = Math.min(route.prices.xanhSM, route.prices.grab, route.prices.grabEV);
            if (route.prices.xanhSM === minPrice) prices[0].highlight = true;
            else if (route.prices.grab === minPrice) prices[1].highlight = true;
            else if (route.prices.grabEV === minPrice) prices[2].highlight = true;

            return (
              <RouteInfo 
                key={route.id} 
                from={route.from}
                to={route.to}
                distance={route.distance}
                pic={route.picName}
                reports={route.reports}
                prices={prices}
              />
            );
          })
        ) : (
          <div className="p-8 text-center text-gray-400 font-medium">
            Không có dữ liệu tuyến đường nào phù hợp.
          </div>
        )}
      </div>
    </div>
  );
}
