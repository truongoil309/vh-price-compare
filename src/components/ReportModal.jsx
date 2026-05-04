"use client";
import { useState, useMemo, useEffect } from 'react';
import { pics } from '@/data/mockData';

export default function ReportModal({ isOpen, onClose, routes, onSubmit }) {
  // Form State
  const [selectedPicId, setSelectedPicId] = useState('');
  const [selectedPoiId, setSelectedPoiId] = useState('');
  const [vehicleType, setVehicleType] = useState('4 chỗ');
  const [distance, setDistance] = useState('');
  const [priceXanhSM, setPriceXanhSM] = useState('');
  const [priceGrab, setPriceGrab] = useState('');
  const [priceGrabEV, setPriceGrabEV] = useState('');

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedPicId('');
      setSelectedPoiId('');
      setVehicleType('4 chỗ');
      setDistance('');
      setPriceXanhSM('');
      setPriceGrab('');
      setPriceGrabEV('');
    }
  }, [isOpen]);

  // Derived state: POIs for selected PIC
  const availablePois = useMemo(() => {
    if (!selectedPicId) return [];
    // Get unique POIs for the selected PIC
    const picRoutes = routes.filter(r => r.picId === selectedPicId);
    
    // Deduplicate POIs just in case there are multiple entries for same from->to
    const uniquePois = [];
    const seen = new Set();
    for (const r of picRoutes) {
      const key = `${r.from}-${r.to}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniquePois.push(r);
      }
    }
    return uniquePois;
  }, [selectedPicId, routes]);

  // Auto-fill distance when POI is selected
  const handlePoiSelect = (e) => {
    const poiId = e.target.value;
    setSelectedPoiId(poiId);
    
    if (poiId) {
      const selectedRoute = availablePois.find(r => r.id === poiId);
      if (selectedRoute) {
        setDistance(parseFloat(selectedRoute.distance).toString());
      }
    } else {
      setDistance('');
    }
  };

  // Validation
  const isValid = selectedPoiId && distance > 0 && (Number(priceXanhSM) > 0 || Number(priceGrab) > 0 || Number(priceGrabEV) > 0);

  const handleSubmit = () => {
    if (!isValid) return;

    const selectedRoute = availablePois.find(r => r.id === selectedPoiId);
    const picInfo = pics.find(p => p.id === selectedPicId);
    
    // Lấy giá trị, nếu trống thì mặc định là 0 hoặc sao chép từ report cũ (ở đây ưu tiên hiển thị 0 nếu không nhập)
    // Nhưng để thực tế hơn, ta lấy giá trị cũ nếu không nhập
    const pXanhSM = Number(priceXanhSM) || selectedRoute.prices.xanhSM;
    const pGrab = Number(priceGrab) || selectedRoute.prices.grab;
    const pGrabEV = Number(priceGrabEV) || selectedRoute.prices.grabEV;

    const newReport = {
      id: `r-new-${Date.now()}`,
      from: selectedRoute.from,
      to: selectedRoute.to,
      distance: `${distance} km`,
      picId: selectedPicId,
      picName: picInfo.name.split(' ').pop(), // short name for table
      reports: selectedRoute.reports + 1,
      prices: {
        xanhSM: pXanhSM,
        grab: pGrab,
        grabEV: pGrabEV
      }
    };

    onSubmit(newReport);
    alert('🎉 Gửi báo cáo thành công!');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
              📝 Báo cáo giá thực tế
            </h2>
            <p className="text-sm text-gray-500 mt-1">Nhập giá bạn thấy — có thể nhập 1, 2 hoặc cả 3 app</p>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto custom-scrollbar flex-1">
          
          {/* PIC Selector */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
              👤 PIC — NGƯỜI BÁO CÁO <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {pics.filter(p => p.id !== 'all').map(pic => (
                <button 
                  key={pic.id} 
                  onClick={() => {
                    setSelectedPicId(pic.id);
                    setSelectedPoiId(''); // reset POI
                  }}
                  className={`flex items-center gap-2 p-2 border rounded-lg transition-colors text-left group ${
                    selectedPicId === pic.id 
                      ? 'border-cyan-400 bg-cyan-50' 
                      : 'border-slate-200 hover:border-cyan-400 hover:bg-cyan-50'
                  }`}
                >
                  <span className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold transition-colors ${
                    selectedPicId === pic.id 
                      ? 'bg-cyan-400 text-white' 
                      : 'bg-slate-100 text-slate-500 group-hover:bg-cyan-400 group-hover:text-white'
                  }`}>
                    {pic.short}
                  </span>
                  <span className={`text-sm font-medium ${selectedPicId === pic.id ? 'text-cyan-700' : 'text-gray-700'}`}>
                    {pic.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* POI Selector */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
              📍 ĐIỂM POI PHỤ TRÁCH <span className="text-red-500">*</span>
            </label>
            
            {!selectedPicId ? (
              <div className="w-full border border-orange-200 bg-orange-50/50 text-orange-500 rounded-xl p-3 text-sm text-center font-medium border-dashed cursor-not-allowed">
                + Vui lòng chọn PIC trước để xem danh sách POI phụ trách
              </div>
            ) : (
              <select 
                value={selectedPoiId}
                onChange={handlePoiSelect}
                className={`w-full border rounded-xl px-4 py-3 outline-none transition-all font-medium appearance-none cursor-pointer ${
                  selectedPoiId ? 'border-cyan-400 bg-white text-gray-800 ring-2 ring-cyan-50' : 'border-gray-200 bg-slate-50 text-gray-500 hover:border-cyan-300'
                }`}
              >
                <option value="" disabled>-- Vui lòng chọn Tuyến đường (POI) --</option>
                {availablePois.map(poi => (
                  <option key={poi.id} value={poi.id}>
                    {poi.from} → {poi.to}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Vehicle Type */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
              LOẠI XE <span className="text-red-500">*</span>
            </label>
            <div className="flex bg-slate-50 rounded-xl p-1 border border-slate-200 w-full">
              {['4 chỗ', '7 chỗ', 'Xe máy'].map((type, idx) => (
                <button 
                  key={type}
                  onClick={() => setVehicleType(type)}
                  className={`flex-1 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${
                    vehicleType === type 
                      ? 'bg-white text-cyan-500 font-bold shadow-sm border border-cyan-100' 
                      : 'text-gray-500 hover:bg-white border border-transparent'
                  }`}
                >
                  <span className="text-lg">{idx === 0 ? '🚙' : idx === 1 ? '🚐' : '🛵'}</span> {type}
                </button>
              ))}
            </div>
          </div>

          {/* Distance */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
              QUÃNG ĐƯỜNG (KM) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input 
                type="number" 
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="VD: 12.5" 
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-50 transition-all text-gray-700 font-medium" 
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">km</span>
            </div>
          </div>

          {/* Time Frame */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
              KHUNG GIỜ HIỆN TẠI
            </label>
            <div className="border-2 border-pink-400 bg-pink-50 rounded-xl p-3 flex items-center gap-3 cursor-pointer">
              <span className="text-2xl">🌆</span>
              <div>
                <div className="font-bold text-pink-600">Cao điểm Tối</div>
                <div className="text-xs text-pink-500 font-medium">20h - 22h</div>
              </div>
            </div>
          </div>

          {/* Prices */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
              GIÁ TRÊN TỪNG APP (đ) — BỎ TRỐNG NẾU KHÔNG CÓ
            </label>
            <div className="space-y-3">
              <div className="flex items-center gap-3 border border-gray-200 rounded-xl p-3 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-50 transition-all">
                <div className="w-8 h-8 rounded-full bg-cyan-400 flex shrink-0"></div>
                <div className="font-bold text-gray-700 w-24 shrink-0">Xanh SM</div>
                <input 
                  type="number" 
                  value={priceXanhSM}
                  onChange={(e) => setPriceXanhSM(e.target.value)}
                  placeholder="Nhập giá..." 
                  className="flex-1 outline-none text-right font-bold text-lg text-gray-800 placeholder:text-gray-300 placeholder:font-normal" 
                />
                <span className="text-gray-400 font-medium">đ</span>
              </div>
              <div className="flex items-center gap-3 border border-gray-200 rounded-xl p-3 focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-50 transition-all">
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex shrink-0"></div>
                <div className="font-bold text-gray-700 w-24 shrink-0">Grab</div>
                <input 
                  type="number" 
                  value={priceGrab}
                  onChange={(e) => setPriceGrab(e.target.value)}
                  placeholder="Nhập giá..." 
                  className="flex-1 outline-none text-right font-bold text-lg text-gray-800 placeholder:text-gray-300 placeholder:font-normal" 
                />
                <span className="text-gray-400 font-medium">đ</span>
              </div>
              <div className="flex items-center gap-3 border border-gray-200 rounded-xl p-3 focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-50 transition-all">
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex shrink-0"></div>
                <div className="font-bold text-gray-700 w-24 shrink-0">Grab Xe Điện</div>
                <input 
                  type="number" 
                  value={priceGrabEV}
                  onChange={(e) => setPriceGrabEV(e.target.value)}
                  placeholder="Nhập giá..." 
                  className="flex-1 outline-none text-right font-bold text-lg text-gray-800 placeholder:text-gray-300 placeholder:font-normal" 
                />
                <span className="text-gray-400 font-medium">đ</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 font-bold text-gray-500 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            Hủy
          </button>
          <button 
            onClick={handleSubmit}
            disabled={!isValid}
            className={`flex-1 py-3 font-bold text-white rounded-xl shadow-sm transition-all ${
              isValid 
                ? 'bg-cyan-500 hover:bg-cyan-600 shadow-cyan-200 cursor-pointer' 
                : 'bg-cyan-300 cursor-not-allowed opacity-70 shadow-none'
            }`}
          >
            Gửi Báo Cáo
          </button>
        </div>
        
      </div>
    </div>
  );
}
