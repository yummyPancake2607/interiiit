import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut } from 'lucide-react';
import AnimatedBackground from './components/AnimatedBackground';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import EnergyInfo from './components/EnergyInfo';
import Footer from './components/Footer';
import LoginDialog from './components/LoginDialog';
import DashboardView from './components/DashboardView';
import CapacityOverview from './components/CapacityOverview';

interface Note {
  id: string;
  blockName: string;
  date: string;
  energyConsumption: string;
  note: string;
}

interface DailyConsumptionEntry {
  blockName: string;
  day: number;
  month: number; // 0-indexed (0 = January, 9 = October)
  year: number;
  consumption: number;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [dailyConsumptionData, setDailyConsumptionData] = useState<DailyConsumptionEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2025, 9, 1)); // October 1, 2025 (month is 0-indexed)

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleAddNote = (blockName: string, date: string, energyConsumption: string, note: string) => {
    // Parse the date to get the day, month, and year
    const selectedDate = new Date(date);
    const dayOfMonth = selectedDate.getDate();
    const month = selectedDate.getMonth();
    const year = selectedDate.getFullYear();
    
    // Add daily consumption data
    if (energyConsumption && !isNaN(parseFloat(energyConsumption))) {
      const newEntry: DailyConsumptionEntry = {
        blockName,
        day: dayOfMonth,
        month,
        year,
        consumption: parseFloat(energyConsumption),
      };
      setDailyConsumptionData(prev => {
        // Remove existing entry for same block, day, month, and year if exists
        const filtered = prev.filter(entry => !(
          entry.blockName === blockName && 
          entry.day === dayOfMonth && 
          entry.month === month && 
          entry.year === year
        ));
        return [...filtered, newEntry];
      });
    }
    
    // Add note if provided
    if (note.trim()) {
      const newNote: Note = {
        id: Date.now().toString(),
        blockName,
        date,
        energyConsumption,
        note,
      };
      setNotes(prev => [...prev, newNote]);
    }
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
  };

  const handleBlockSelect = (blockName: string) => {
    setSelectedBlock(blockName);
  };

  const handleBackToHome = () => {
    setSelectedBlock(null);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setSelectedBlock(null);
  };

  return (
    <div className="min-h-screen text-white">
      <AnimatedBackground />
      {!selectedBlock && <Sidebar isAuthenticated={isAuthenticated} onBlockSelect={handleBlockSelect} />}
      
      {/* Logout Button */}
      <AnimatePresence>
        {isAuthenticated && (
          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            onClick={handleLogout}
            className="fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-2 bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-lg hover:bg-red-900/40 hover:border-red-500/50 transition-all text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut className="w-4 h-4 text-slate-400" />
            <span className="text-slate-300">Logout</span>
          </motion.button>
        )}
      </AnimatePresence>
      
      {selectedBlock ? (
        <DashboardView 
          blockName={selectedBlock} 
          onBack={handleBackToHome}
          notes={notes.filter(note => note.blockName === selectedBlock)}
          onDeleteNote={handleDeleteNote}
          dailyConsumptionData={dailyConsumptionData.filter(entry => entry.blockName === selectedBlock)}
        />
      ) : isAuthenticated ? (
        <main>
          <CapacityOverview 
            onAddNote={handleAddNote} 
            dailyConsumptionData={dailyConsumptionData}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
          <Footer />
        </main>
      ) : (
        <main>
          <Hero onOpenLogin={() => setLoginDialogOpen(true)} />
          <TechStack />
          <EnergyInfo />
          <Footer />
        </main>
      )}

      <LoginDialog 
        open={loginDialogOpen}
        onOpenChange={setLoginDialogOpen}
        onLogin={handleLogin}
      />
    </div>
  );
}
