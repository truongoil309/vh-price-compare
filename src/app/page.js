import Header from '@/components/Header';
import FilterPIC from '@/components/FilterPIC';
import RouteSelector from '@/components/RouteSelector';
import PriceCard from '@/components/PriceCard';
import HistoryTable from '@/components/HistoryTable';
import FloatingActionButton from '@/components/FloatingActionButton';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans pb-24 text-gray-800">
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-4 py-8">
        <FilterPIC />
        
        <RouteSelector />
        
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <PriceCard 
            provider="Xanh SM"
            tag="Tăng Vừa"
            tagColor="text-orange-500 border-orange-200 bg-orange-50"
            index={1}
            time="17:13"
            date="04-05"
            price="127.000"
            perKm="12.212"
            colorTheme="cyan"
            active={true}
            comparisons={[
              { to: 'Grab', direction: 'up', percent: '14.3%', dotClass: 'bg-emerald-500' },
              { to: 'Grab Xe Điện', direction: 'up', percent: '18%', dotClass: 'bg-emerald-500' },
            ]}
          />
          <PriceCard 
            provider="Grab"
            tag="Ổn Định"
            tagColor="text-amber-600 border-amber-200 bg-amber-50"
            index={2}
            time="17:13"
            date="04-05"
            price="110.000"
            perKm="10.577"
            colorTheme="green"
            active={true}
            comparisons={[
              { to: 'Xanh SM', direction: 'down', percent: '14.3%', dotClass: 'bg-cyan-400' },
              { to: 'Grab Xe Điện', direction: 'up', percent: '3.7%', dotClass: 'bg-emerald-500' },
            ]}
          />
          <PriceCard 
            provider="Grab Xe Điện"
            tag="Ổn Định"
            tagColor="text-amber-600 border-amber-200 bg-amber-50"
            index={3}
            time="17:13"
            date="04-05"
            price="106.000"
            perKm="10.192"
            colorTheme="green"
            active={true}
            comparisons={[
              { to: 'Xanh SM', direction: 'down', percent: '18%', dotClass: 'bg-cyan-400' },
              { to: 'Grab', direction: 'down', percent: '3.7%', dotClass: 'bg-emerald-500' },
            ]}
          />
        </div>
        
        <HistoryTable />
      </main>
      
      <FloatingActionButton />
    </div>
  );
}
