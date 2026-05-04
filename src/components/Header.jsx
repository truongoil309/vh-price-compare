export default function Header() {
  return (
    <div className="flex flex-col items-center pt-6 pb-4 border-b border-gray-100 bg-white">
      <div className="flex items-center gap-2 mb-4 px-6 py-2 bg-white rounded-full shadow-sm border border-gray-100">
        <span className="text-xl">🚕</span>
        <h1 className="text-xl font-semibold text-emerald-500">Platform Miền Bắc - So sánh giá</h1>
        <button className="ml-4 p-2 rounded-full hover:bg-gray-100 text-gray-400">
          🌙
        </button>
      </div>
      <p className="text-gray-500 text-sm mb-6 font-medium">So sánh giá xe công nghệ thực tế từ đội ngũ vận hành Xanh SM Platform Hà Nội</p>
      
      <div className="flex flex-wrap items-center justify-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 w-fit">
        <button className="flex items-center gap-2 px-5 py-2 bg-cyan-400 text-white rounded-xl font-medium shadow-sm">
          <span>📊</span> So sánh giá
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-colors">
          <span>📝</span> Feed báo cáo
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-colors">
          <span>📈</span> Thống kê
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-colors">
          <span>📋</span> Report
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-colors">
          <span>👤</span> Thông tin TX
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-colors">
          <span>⭐</span> Phân Loại TX
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-colors">
          <span>🛡️</span> Check Gian Lận
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:bg-gray-50 rounded-xl font-medium transition-colors">
          <span>🚘</span> Limo
        </button>
      </div>
    </div>
  );
}
