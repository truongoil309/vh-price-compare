"use client";
import { useState, useMemo } from 'react';
import Header from '@/components/Header';
import FilterPIC from '@/components/FilterPIC';
import RouteSelector from '@/components/RouteSelector';
import PriceCard from '@/components/PriceCard';
import HistoryTable from '@/components/HistoryTable';
import FloatingActionButton from '@/components/FloatingActionButton';
import ReportModal from '@/components/ReportModal';
import { pics, routesData } from '@/data/mockData';

export default function Home() {
  const [selectedPic, setSelectedPic] = useState('all');
  const [selectedPoi, setSelectedPoi] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [routesList, setRoutesList] = useState(routesData); // Quản lý state danh sách tuyến

  // When PIC changes, reset POI to all
  const handleSelectPic = (picId) => {
    setSelectedPic(picId);
    setSelectedPoi('all');
  };

  const selectedPicName = pics.find(p => p.id === selectedPic)?.name || 'Tất cả PIC';

  // Filter routes based on selected PIC and POI
  const filteredRoutes = useMemo(() => {
    let filtered = routesList;
    if (selectedPic !== 'all') {
      filtered = filtered.filter(r => r.picId === selectedPic);
    }
    
    // For the dropdown, we need all routes of the selected PIC
    const dropdownRoutes = [...filtered];

    if (selectedPoi !== 'all') {
      filtered = filtered.filter(r => r.id === selectedPoi);
    }

    return { displayRoutes: filtered, dropdownRoutes };
  }, [selectedPic, selectedPoi, routesList]);

  const { displayRoutes, dropdownRoutes } = filteredRoutes;

  // Calculate average prices for the PriceCards based on displayRoutes
  const avgPrices = useMemo(() => {
    if (displayRoutes.length === 0) return { xanhSM: 0, grab: 0, grabEV: 0, perKm: 0 };
    
    let totalXanh = 0;
    let totalGrab = 0;
    let totalGrabEV = 0;
    let totalKm = 0;
    
    displayRoutes.forEach(r => {
      totalXanh += r.prices.xanhSM;
      totalGrab += r.prices.grab;
      totalGrabEV += r.prices.grabEV;
      totalKm += parseFloat(r.distance);
    });

    const count = displayRoutes.length;
    return {
      xanhSM: Math.round(totalXanh / count),
      grab: Math.round(totalGrab / count),
      grabEV: Math.round(totalGrabEV / count),
      // Rough perKm calculation based on total distances vs total prices
      xanhSMPerKm: (totalXanh / totalKm).toLocaleString('vi-VN', { maximumFractionDigits: 3 }),
      grabPerKm: (totalGrab / totalKm).toLocaleString('vi-VN', { maximumFractionDigits: 3 }),
      grabEVPerKm: (totalGrabEV / totalKm).toLocaleString('vi-VN', { maximumFractionDigits: 3 }),
    };
  }, [displayRoutes]);

  // Handle adding a new report
  const handleAddReport = (newReport) => {
    // Đẩy báo cáo mới lên đầu danh sách
    setRoutesList([newReport, ...routesList]);
    
    // Tùy chọn: Tự động chuyển PIC đang lọc sang PIC vừa báo cáo để thấy ngay kết quả
    setSelectedPic(newReport.picId);
    setSelectedPoi('all');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans pb-24 text-gray-800">
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 py-8">
        <FilterPIC 
          pics={pics} 
          selectedPic={selectedPic} 
          onSelectPic={handleSelectPic} 
        />
        
        <RouteSelector 
          routes={dropdownRoutes} 
          selectedPoi={selectedPoi} 
          onSelectPoi={setSelectedPoi}
          selectedPicName={selectedPicName}
        />
        
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <PriceCard 
            provider="Xanh SM"
            tag={selectedPic !== 'all' ? "Ổn Định" : "Tăng Vừa"}
            tagColor={selectedPic !== 'all' ? "text-amber-600 border-amber-200 bg-amber-50" : "text-orange-500 border-orange-200 bg-orange-50"}
            index={1}
            time="12:21"
            date="24-03"
            price={avgPrices.xanhSM}
            perKm={avgPrices.xanhSMPerKm}
            colorTheme="cyan"
            active={true}
            comparePrice1={avgPrices.grab}
            compareName1="Grab"
            comparePrice2={avgPrices.grabEV}
            compareName2="Grab Xe Điện"
          />
          <PriceCard 
            provider="Grab"
            tag="Ổn Định"
            tagColor="text-amber-600 border-amber-200 bg-amber-50"
            index={2}
            time="12:21"
            date="24-03"
            price={avgPrices.grab}
            perKm={avgPrices.grabPerKm}
            colorTheme="green"
            active={true}
            comparePrice1={avgPrices.xanhSM}
            compareName1="Xanh SM"
            comparePrice2={avgPrices.grabEV}
            compareName2="Grab Xe Điện"
          />
          <PriceCard 
            provider="Grab Xe Điện"
            tag="Ổn Định"
            tagColor="text-amber-600 border-amber-200 bg-amber-50"
            index={3}
            time="12:21"
            date="24-03"
            price={avgPrices.grabEV}
            perKm={avgPrices.grabEVPerKm}
            colorTheme="green"
            active={true}
            comparePrice1={avgPrices.xanhSM}
            compareName1="Xanh SM"
            comparePrice2={avgPrices.grab}
            compareName2="Grab"
          />
        </div>
        
        <HistoryTable routes={displayRoutes} picName={selectedPicName} />
      </main>
      
      <FloatingActionButton onClick={() => setIsModalOpen(true)} />
      <ReportModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        routes={routesList} 
        onSubmit={handleAddReport} 
      />
    </div>
  );
}
