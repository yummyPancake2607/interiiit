import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Zap, TrendingUp, AlertTriangle, CheckCircle, Activity, Plus, Sparkles, Calendar as CalendarIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import AddDataDialog from './AddDataDialog';
import { format } from 'date-fns';

// Base capacity data (for weekdays)
const baseCapacityData = {
  total: {
    maxCapacity: 28000, // kWh - Sum of all blocks (6500 + 4375 + 7750 + 9375) - reduced by 50%
  },
  blocks: [
    {
      name: 'Academic Block',
      maxCapacity: 6500,
      baseUsage: 5665, // Weekday usage - reduced by 50%
      basePredictedUsage: 5269,
      color: 'bg-blue-500',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Administrative Block',
      maxCapacity: 4375,
      baseUsage: 3557, // Weekday usage - reduced by 50%
      basePredictedUsage: 3650,
      color: 'bg-cyan-500',
      gradient: 'from-cyan-500 to-cyan-600',
    },
    {
      name: 'Residential Block',
      maxCapacity: 7750,
      baseUsage: 6600, // Weekday usage - reduced by 50%
      basePredictedUsage: 6788,
      color: 'bg-blue-500',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Hostel',
      maxCapacity: 9375,
      baseUsage: 8563, // Weekday usage - reduced by 50%
      basePredictedUsage: 8900,
      color: 'bg-blue-500',
      gradient: 'from-blue-500 to-blue-600',
    },
  ],
};

// Seeded random number generator for consistent results based on date
const seededRandom = (seed: number) => {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
};

// Generate a seed from date and block name
const generateSeed = (date: Date, blockName: string) => {
  const dateString = date.toISOString().split('T')[0]; // YYYY-MM-DD
  let hash = 0;
  const str = dateString + blockName;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
};

// Function to calculate usage based on day of week and date
const calculateUsageForDate = (
  date: Date, 
  blockName: string, 
  baseUsage: number, 
  dailyConsumptionData: DailyConsumptionEntry[]
) => {
  const dayOfMonth = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
  
  // Check if this is October 2025
  const isOctober2025 = year === 2025 && month === 9; // October is month 9 (0-indexed)
  
  // For days 30 and 31 in October 2025, default to 0 if no data has been added
  if (isOctober2025 && (dayOfMonth === 30 || dayOfMonth === 31)) {
    // Check if there's manually added data for this date and block
    const manualEntry = dailyConsumptionData.find(
      entry => entry.blockName === blockName && 
               entry.day === dayOfMonth && 
               entry.month === month && 
               entry.year === year
    );
    
    // If manual data exists, use it; otherwise return 0
    return manualEntry ? manualEntry.consumption : 0;
  }
  
  // Check if there's manually added data for this date and block (for all other dates)
  const manualEntry = dailyConsumptionData.find(
    entry => entry.blockName === blockName && 
             entry.day === dayOfMonth && 
             entry.month === month && 
             entry.year === year
  );
  
  // If manual data exists, use it
  if (manualEntry) {
    return manualEntry.consumption;
  }
  
  // Otherwise, calculate based on patterns
  const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  
  // Generate consistent random variation for this specific date and block
  const seed = generateSeed(date, blockName);
  const randomFactor = seededRandom(seed);
  
  // Random variation between -10% to +10% (using variations: 3,4,5,6,7,9,10%)
  const variations = [0.03, 0.04, 0.05, 0.06, 0.07, 0.09, 0.10];
  const variationIndex = Math.floor(randomFactor * variations.length);
  const variation = variations[variationIndex];
  const isIncrease = seededRandom(seed + 1) > 0.5;
  const dailyVariation = isIncrease ? (1 + variation) : (1 - variation);
  
  let usage = baseUsage;
  
  // Apply weekend pattern first
  switch (blockName) {
    case 'Academic Block':
      // Academic building: much less on weekends (30-40% of weekday usage)
      usage = isWeekend ? baseUsage * (0.30 + seededRandom(seed + 2) * 0.10) : baseUsage;
      break;
    
    case 'Administrative Block':
      // Administrative: significantly less on weekends (25-35% of weekday usage)
      usage = isWeekend ? baseUsage * (0.25 + seededRandom(seed + 2) * 0.10) : baseUsage;
      break;
    
    case 'Residential Block':
      // Residential: slightly more on weekends (105-115% of weekday usage)
      usage = isWeekend ? baseUsage * (1.05 + seededRandom(seed + 2) * 0.10) : baseUsage;
      break;
    
    case 'Hostel':
      // Hostel: more on weekends as students are in hostel (110-125% of weekday usage)
      usage = isWeekend ? baseUsage * (1.10 + seededRandom(seed + 2) * 0.15) : baseUsage;
      break;
  }
  
  // Apply daily variation on top of weekend pattern
  return Math.round(usage * dailyVariation);
};

// Function to calculate AI predicted usage for next day based on current day
const calculatePredictedUsageForDate = (date: Date, blockName: string, baseUsage: number, dailyConsumptionData: DailyConsumptionEntry[]) => {
  // Calculate next day
  const nextDay = new Date(date);
  nextDay.setDate(nextDay.getDate() + 1);
  
  // Get current day's actual usage
  const currentDayUsage = calculateUsageForDate(date, blockName, baseUsage, dailyConsumptionData);
  
  // Generate seed for prediction variance
  const seed = generateSeed(nextDay, blockName + '_predicted');
  const randomFactor = seededRandom(seed);
  
  // AI prediction: 70% based on current day, 30% based on next day's pattern
  // This creates a realistic prediction that's influenced by today's consumption
  const nextDayBaseUsage = calculateUsageForDate(nextDay, blockName, baseUsage, []);
  
  // Blend current day trend with next day's expected pattern
  const blendFactor = 0.7; // 70% weight to current day
  const predictedUsage = (currentDayUsage * blendFactor) + (nextDayBaseUsage * (1 - blendFactor));
  
  // Add small variation (-3% to +3%) for AI uncertainty
  const variation = (randomFactor * 0.06) - 0.03;
  return Math.round(predictedUsage * (1 + variation));
};

interface DailyConsumptionEntry {
  blockName: string;
  day: number;
  month: number; // 0-indexed (0 = January, 9 = October)
  year: number;
  consumption: number;
}

const getStatusInfo = (percentage: number) => {
  if (percentage > 100) {
    return {
      status: 'OVERLOAD',
      color: 'text-red-500',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500',
      icon: AlertTriangle,
      message: 'CAPACITY EXCEEDED - Immediate action required',
    };
  }
  if (percentage >= 90) {
    return {
      status: 'Critical',
      color: 'text-red-400',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/50',
      icon: AlertTriangle,
      message: 'Near maximum capacity',
    };
  }
  if (percentage >= 75) {
    return {
      status: 'Warning',
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/50',
      icon: TrendingUp,
      message: 'Approaching threshold',
    };
  }
  return {
    status: 'Optimal',
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/50',
    icon: CheckCircle,
    message: 'Operating normally',
  };
};

interface CapacityOverviewProps {
  onAddNote: (blockName: string, date: string, energyConsumption: string, note: string) => void;
  dailyConsumptionData: DailyConsumptionEntry[];
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export default function CapacityOverview({ onAddNote, dailyConsumptionData, selectedDate, onDateChange }: CapacityOverviewProps) {
  const [isAddDataOpen, setIsAddDataOpen] = useState(false);
  const [showOverloadAlert, setShowOverloadAlert] = useState(false);
  const [overloadedBlocks, setOverloadedBlocks] = useState<string[]>([]);
  
  // Calculate current usage and predicted usage for each block based on selected date
  const capacityData = {
    total: {
      maxCapacity: baseCapacityData.total.maxCapacity,
      currentUsage: 0, // Will be calculated below
    },
    blocks: baseCapacityData.blocks.map(block => ({
      ...block,
      currentUsage: calculateUsageForDate(selectedDate, block.name, block.baseUsage, dailyConsumptionData),
      predictedUsage: calculatePredictedUsageForDate(selectedDate, block.name, block.baseUsage, dailyConsumptionData),
    })),
  };
  
  // Calculate total current usage
  capacityData.total.currentUsage = capacityData.blocks.reduce(
    (sum, block) => sum + block.currentUsage, 
    0
  );
  
  const totalPercentage = (capacityData.total.currentUsage / capacityData.total.maxCapacity) * 100;
  const totalStatus = getStatusInfo(totalPercentage);
  
  // Check for overloaded blocks
  useEffect(() => {
    const overloaded = capacityData.blocks
      .filter(block => (block.currentUsage / block.maxCapacity) * 100 > 100)
      .map(block => block.name);
    
    if (overloaded.length > 0) {
      setOverloadedBlocks(overloaded);
      setShowOverloadAlert(true);
    }
  }, [dailyConsumptionData, selectedDate]);

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-5xl mb-4 pb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent leading-tight">
            IIIT Nagpur Energy Capacity
          </h1>
          <p className="text-xl text-slate-400">Real-time electricity consumption monitoring</p>
        </motion.div>

        {/* Total Capacity Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700 shadow-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Zap className="w-8 h-8 text-blue-400" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-slate-200">Total Campus Daily Capacity</CardTitle>
                    <CardDescription className="text-slate-400">Daily maximum load capacity across all facilities</CardDescription>
                  </div>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${totalStatus.bgColor} border ${totalStatus.borderColor}`}>
                  <totalStatus.icon className={`w-5 h-5 ${totalStatus.color}`} />
                  <span className={totalStatus.color}>{totalStatus.status}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <p className="text-sm text-slate-400">Daily Max Capacity</p>
                  <p className="text-3xl text-slate-200">{capacityData.total.maxCapacity.toLocaleString()} <span className="text-lg text-slate-400">kWh</span></p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-slate-400">Daily Current Usage</p>
                  <p className="text-3xl text-slate-200">{capacityData.total.currentUsage.toLocaleString()} <span className="text-lg text-slate-400">kWh</span></p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-slate-400">Available Capacity</p>
                  <p className="text-3xl text-green-400">{(capacityData.total.maxCapacity - capacityData.total.currentUsage).toLocaleString()} <span className="text-lg text-slate-400">kWh</span></p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Capacity Utilization</span>
                  <span className={totalStatus.color}>{totalPercentage.toFixed(1)}%</span>
                </div>
                <Progress value={Math.min(totalPercentage, 100)} className="h-3" />
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Activity className="w-4 h-4" />
                  <span>{totalStatus.message}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Individual Block Capacities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="mb-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl text-slate-200">Block-wise Capacity Status</h2>
              <Button 
                onClick={() => setIsAddDataOpen(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Data
              </Button>
            </div>
            
            {/* Date Selector - Moved below */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-600 text-slate-300 flex items-center gap-2"
                  >
                    <CalendarIcon className="w-4 h-4" />
                    {format(selectedDate, 'PPP')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-slate-900 border-slate-700" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => date && onDateChange(date)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              
              {/* Day type indicator */}
              {(selectedDate.getDay() === 0 || selectedDate.getDay() === 6) && (
                <div className="flex items-center gap-2 text-sm bg-blue-500/10 border border-blue-500/30 rounded-lg px-4 py-2 text-blue-300">
                  <CalendarIcon className="w-4 h-4" />
                  <span>Weekend usage pattern: Academic/Admin usage reduced, Hostel/Residential usage increased</span>
                </div>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capacityData.blocks.map((block, index) => {
              const percentage = (block.currentUsage / block.maxCapacity) * 100;
              const status = getStatusInfo(percentage);
              const StatusIcon = status.icon;

              return (
                <motion.div
                  key={block.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Card className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-xl text-slate-200">{block.name}</CardTitle>
                        <div className={`px-3 py-1 rounded-full ${status.bgColor} border ${status.borderColor}`}>
                          <span className={`text-sm ${status.color}`}>{status.status}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <StatusIcon className={`w-4 h-4 ${status.color}`} />
                        <span>{status.message}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-slate-400 mb-1">Daily Max Capacity</p>
                          <p className="text-lg text-slate-200">{block.maxCapacity.toLocaleString()} <span className="text-sm text-slate-400">kWh</span></p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 mb-1">Daily Current Usage</p>
                          <p className="text-lg text-slate-200">{block.currentUsage.toLocaleString()} <span className="text-sm text-slate-400">kWh</span></p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400">Utilization</span>
                          <span className={status.color}>{percentage.toFixed(1)}%</span>
                        </div>
                        <div className="relative">
                          <Progress value={Math.min(percentage, 100)} className="h-2.5" />
                          <div 
                            className={`absolute top-0 h-2.5 rounded-full bg-gradient-to-r ${block.gradient} transition-all`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>0 kWh</span>
                          <span>{block.maxCapacity.toLocaleString()} kWh</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-800">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-400">Available</span>
                          <span className="text-sm text-green-400">{(block.maxCapacity - block.currentUsage).toLocaleString()} kWh</span>
                        </div>
                      </div>

                      {/* AI Predicted Utilization */}
                      <div className="pt-4 border-t border-slate-800 mt-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Sparkles className="w-4 h-4 text-purple-400" />
                          <span className="text-sm text-purple-300">AI Predicted Utilization (Next Day)</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-400">Predicted Usage</span>
                            <span className="text-purple-300">{((block.predictedUsage / block.maxCapacity) * 100).toFixed(1)}%</span>
                          </div>
                          <div className="relative h-2.5 bg-slate-800 rounded-full overflow-hidden">
                            <div 
                              className="absolute top-0 h-2.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all"
                              style={{ width: `${Math.min((block.predictedUsage / block.maxCapacity) * 100, 100)}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-500">
                              {block.predictedUsage.toLocaleString()} kWh
                            </span>
                            <span className={`flex items-center gap-1 ${
                              block.predictedUsage > block.currentUsage 
                                ? 'text-orange-400' 
                                : 'text-green-400'
                            }`}>
                              {block.predictedUsage > block.currentUsage ? '↑' : '↓'} 
                              {Math.abs(((block.predictedUsage - block.currentUsage) / block.currentUsage) * 100).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8"
        >
          <Card className="bg-blue-500/10 border-blue-500/30">
            <CardContent className="py-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-slate-300">
                  <p className="mb-2">
                    <strong className="text-blue-400">Note:</strong> These values represent the daily electricity consumption and maximum capacity thresholds for IIIT Nagpur facilities.
                  </p>
                  <p className="text-slate-400 mb-2">
                    The system continuously monitors usage patterns and provides real-time status updates to prevent overload situations and optimize energy distribution across campus.
                  </p>
                  <p className="text-slate-400">
                    <strong className="text-blue-400">Usage Patterns:</strong> Select different dates to see how consumption varies. Academic and Administrative blocks show reduced usage on weekends (Saturdays & Sundays), while Hostel and Residential blocks show increased usage during weekends when students are on campus.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
      {/* Add Data Dialog */}
      <AddDataDialog 
        open={isAddDataOpen} 
        onOpenChange={setIsAddDataOpen}
        onAddNote={onAddNote}
      />
      
      {/* Overload Warning Alert */}
      <AlertDialog open={showOverloadAlert} onOpenChange={setShowOverloadAlert}>
        <AlertDialogContent className="bg-slate-900 border-red-500/50">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-red-500/20 rounded-full">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
              <AlertDialogTitle className="text-2xl text-red-400">
                CAPACITY OVERLOAD WARNING
              </AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-slate-300 text-base">
              <div className="space-y-4 pt-4">
                <p className="text-red-300">
                  The following building{overloadedBlocks.length > 1 ? 's have' : ' has'} exceeded maximum capacity limits:
                </p>
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <ul className="space-y-2">
                    {overloadedBlocks.map((blockName) => {
                      const block = capacityData.blocks.find(b => b.name === blockName);
                      const percentage = block ? ((block.currentUsage / block.maxCapacity) * 100).toFixed(1) : '0';
                      return (
                        <li key={blockName} className="flex items-center justify-between text-slate-200">
                          <span className="flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-red-400" />
                            <span className="font-semibold">{blockName}</span>
                          </span>
                          <span className="text-red-400 font-bold">{percentage}% capacity</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <p className="text-slate-400 text-sm">
                  <strong className="text-orange-400">Immediate action required:</strong> Load shedding or capacity redistribution recommended to prevent system failure.
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction 
              onClick={() => setShowOverloadAlert(false)}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Acknowledge Warning
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
