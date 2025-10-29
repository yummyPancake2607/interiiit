import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Building2, Home, GraduationCap, Users } from 'lucide-react';

const menuItems = [
  { name: 'Academic Block', icon: GraduationCap },
  { name: 'Administrative Block', icon: Building2 },
  { name: 'Residential Block', icon: Home },
  { name: 'Hostel', icon: Users },
];

interface SidebarProps {
  isAuthenticated: boolean;
  onBlockSelect: (blockName: string) => void;
}

export default function Sidebar({ isAuthenticated, onBlockSelect }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Show button when scrolling up or at the top
          if (currentScrollY < lastScrollY || currentScrollY < 50) {
            setIsVisible(true);
          } 
          // Hide button when scrolling down
          else if (currentScrollY > lastScrollY && currentScrollY > 100) {
            setIsVisible(false);
          }

          setLastScrollY(currentScrollY);
          ticking = false;
        });

        ticking = true;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Show button when cursor is near the top (within 100px)
      if (e.clientY < 100) {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isAuthenticated, lastScrollY]);

  if (!isAuthenticated) {
    return null;
  }

  const handleBlockClick = (blockName: string) => {
    onBlockSelect(blockName);
    setIsOpen(false);
  };

  return (
    <>
      {/* Menu Toggle Button */}
      <AnimatePresence>
        {isVisible && !isOpen && (
          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-6 left-6 z-50 p-3 bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-lg hover:bg-slate-700/80 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu className="w-6 h-6 text-blue-400" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Sidebar Panel */}
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-slate-900/95 backdrop-blur-md border-r border-slate-700 z-40 overflow-y-auto"
            >
              <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                  <h2 className="text-slate-400 mb-4">IIIT Nagpur</h2>
                  <div className="h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
                </div>

                {/* Menu Items */}
                <div className="space-y-2">
                  {menuItems.map((item, index) => (
                    <motion.button
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ 
                        x: 8,
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                      }}
                      onClick={() => handleBlockClick(item.name)}
                      className="w-full flex items-center gap-4 p-4 rounded-lg text-left transition-colors border border-transparent hover:border-blue-500/20"
                    >
                      <item.icon className="w-5 h-5 text-blue-400" />
                      <span className="text-slate-200">{item.name}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Info Section */}
                <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                  <p className="text-slate-400 text-sm">
                    Select a block to view detailed energy consumption analytics and predictions.
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
