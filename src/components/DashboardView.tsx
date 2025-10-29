import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, TrendingUp, TrendingDown, Zap, Calendar, AlertTriangle, Activity, Sparkles, FileText, ChevronDown, ChevronUp, X } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell, ComposedChart } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { Button } from './ui/button';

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

interface DashboardViewProps {
  blockName: string;
  onBack: () => void;
  notes: Note[];
  onDeleteNote: (noteId: string) => void;
  dailyConsumptionData: DailyConsumptionEntry[];
}

// Mock data for different blocks
const blockData: Record<string, any> = {
  'Academic Block': {
    currentMonth: { month: 'October 2025', consumption: 45320, cost: 362560 },
    predictedMonth: { month: 'November 2025', consumption: 42150, cost: 337200, change: -7.0 },
    monthlyData: [
      { month: 'Apr', consumption: 38500, cost: 308000, avgTemp: 28, peak: 52 },
      { month: 'May', consumption: 42300, cost: 338400, avgTemp: 32, peak: 58 },
      { month: 'Jun', consumption: 48200, cost: 385600, avgTemp: 34, peak: 65 },
      { month: 'Jul', consumption: 51500, cost: 412000, avgTemp: 30, peak: 68 },
      { month: 'Aug', consumption: 49800, cost: 398400, avgTemp: 29, peak: 66 },
      { month: 'Sep', consumption: 46900, cost: 375200, avgTemp: 28, peak: 62 },
    ],
    predictedData: [
      { month: 'Oct', consumption: 45320, cost: 362560, avgTemp: 27, peak: 60 },
      { month: 'Nov', consumption: 42150, cost: 337200, avgTemp: 25, peak: 56 },
      { month: 'Dec', consumption: 39800, cost: 318400, avgTemp: 22, peak: 53 },
      { month: 'Jan', consumption: 38200, cost: 305600, avgTemp: 20, peak: 51 },
      { month: 'Feb', consumption: 40500, cost: 324000, avgTemp: 23, peak: 54 },
      { month: 'Mar', consumption: 43800, cost: 350400, avgTemp: 26, peak: 58 },
      { month: 'Apr', consumption: 46200, cost: 369600, avgTemp: 29, peak: 61 },
      { month: 'May', consumption: 49500, cost: 396000, avgTemp: 33, peak: 65 },
    ],
    dailyPattern: [
      { hour: '00:00', usage: 15 },
      { hour: '03:00', usage: 12 },
      { hour: '06:00', usage: 18 },
      { hour: '09:00', usage: 65 },
      { hour: '12:00', usage: 85 },
      { hour: '15:00', usage: 78 },
      { hour: '18:00', usage: 62 },
      { hour: '21:00', usage: 45 },
    ],
    dailyConsumption: [
      { day: 1, consumption: 1565 }, { day: 2, consumption: 1548 }, { day: 3, consumption: 1572 },
      { day: 4, consumption: 1185 }, { day: 5, consumption: 795 }, { day: 6, consumption: 1492 },
      { day: 7, consumption: 1583 }, { day: 8, consumption: 1538 }, { day: 9, consumption: 1575 },
      { day: 10, consumption: 1552 }, { day: 11, consumption: 1215 }, { day: 12, consumption: 825 },
      { day: 13, consumption: 1508 }, { day: 14, consumption: 1595 }, { day: 15, consumption: 1545 },
      { day: 16, consumption: 1568 }, { day: 17, consumption: 1530 }, { day: 18, consumption: 1192 },
      { day: 19, consumption: 780 }, { day: 20, consumption: 1525 }, { day: 21, consumption: 1562 },
      { day: 22, consumption: 1555 }, { day: 23, consumption: 1578 }, { day: 24, consumption: 1548 },
      { day: 25, consumption: 1228 }, { day: 26, consumption: 812 }, { day: 27, consumption: 1502 },
      { day: 28, consumption: 1588 }, { day: 29, consumption: 1542 },
    ],
  },
  'Administrative Block': {
    currentMonth: { month: 'October 2025', consumption: 28450, cost: 227600 },
    predictedMonth: { month: 'November 2025', consumption: 29200, cost: 233600, change: 2.6 },
    monthlyData: [
      { month: 'Apr', consumption: 26100, cost: 208800, avgTemp: 28, peak: 38 },
      { month: 'May', consumption: 28900, cost: 231200, avgTemp: 32, peak: 42 },
      { month: 'Jun', consumption: 31200, cost: 249600, avgTemp: 34, peak: 45 },
      { month: 'Jul', consumption: 30500, cost: 244000, avgTemp: 30, peak: 44 },
      { month: 'Aug', consumption: 29800, cost: 238400, avgTemp: 29, peak: 43 },
      { month: 'Sep', consumption: 28100, cost: 224800, avgTemp: 28, peak: 40 },
    ],
    predictedData: [
      { month: 'Oct', consumption: 28450, cost: 227600, avgTemp: 27, peak: 41 },
      { month: 'Nov', consumption: 29200, cost: 233600, avgTemp: 25, peak: 42 },
      { month: 'Dec', consumption: 27800, cost: 222400, avgTemp: 22, peak: 40 },
      { month: 'Jan', consumption: 26500, cost: 212000, avgTemp: 20, peak: 38 },
      { month: 'Feb', consumption: 27200, cost: 217600, avgTemp: 23, peak: 39 },
      { month: 'Mar', consumption: 28900, cost: 231200, avgTemp: 26, peak: 41 },
      { month: 'Apr', consumption: 30100, cost: 240800, avgTemp: 29, peak: 43 },
      { month: 'May', consumption: 31800, cost: 254400, avgTemp: 33, peak: 46 },
    ],
    dailyPattern: [
      { hour: '00:00', usage: 8 },
      { hour: '03:00', usage: 6 },
      { hour: '06:00', usage: 12 },
      { hour: '09:00', usage: 75 },
      { hour: '12:00', usage: 82 },
      { hour: '15:00', usage: 78 },
      { hour: '18:00', usage: 35 },
      { hour: '21:00', usage: 18 },
    ],
    dailyConsumption: [
      { day: 1, consumption: 948 }, { day: 2, consumption: 955 }, { day: 3, consumption: 938 },
      { day: 4, consumption: 928 }, { day: 5, consumption: 785 }, { day: 6, consumption: 945 },
      { day: 7, consumption: 962 }, { day: 8, consumption: 935 }, { day: 9, consumption: 958 },
      { day: 10, consumption: 942 }, { day: 11, consumption: 918 }, { day: 12, consumption: 808 },
      { day: 13, consumption: 952 }, { day: 14, consumption: 965 }, { day: 15, consumption: 940 },
      { day: 16, consumption: 948 }, { day: 17, consumption: 955 }, { day: 18, consumption: 912 },
      { day: 19, consumption: 795 }, { day: 20, consumption: 938 }, { day: 21, consumption: 950 },
      { day: 22, consumption: 960 }, { day: 23, consumption: 945 }, { day: 24, consumption: 932 },
      { day: 25, consumption: 922 }, { day: 26, consumption: 792 }, { day: 27, consumption: 948 },
      { day: 28, consumption: 968 }, { day: 29, consumption: 942 },
    ],
  },
  'Residential Block': {
    currentMonth: { month: 'October 2025', consumption: 52800, cost: 422400 },
    predictedMonth: { month: 'November 2025', consumption: 54300, cost: 434400, change: 2.8 },
    monthlyData: [
      { month: 'Apr', consumption: 48200, cost: 385600, avgTemp: 28, peak: 68 },
      { month: 'May', consumption: 51500, cost: 412000, avgTemp: 32, peak: 72 },
      { month: 'Jun', consumption: 55800, cost: 446400, avgTemp: 34, peak: 78 },
      { month: 'Jul', consumption: 54200, cost: 433600, avgTemp: 30, peak: 75 },
      { month: 'Aug', consumption: 53100, cost: 424800, avgTemp: 29, peak: 74 },
      { month: 'Sep', consumption: 51900, cost: 415200, avgTemp: 28, peak: 71 },
    ],
    predictedData: [
      { month: 'Oct', consumption: 52800, cost: 422400, avgTemp: 27, peak: 72 },
      { month: 'Nov', consumption: 54300, cost: 434400, avgTemp: 25, peak: 74 },
      { month: 'Dec', consumption: 51200, cost: 409600, avgTemp: 22, peak: 70 },
      { month: 'Jan', consumption: 49800, cost: 398400, avgTemp: 20, peak: 68 },
      { month: 'Feb', consumption: 50500, cost: 404000, avgTemp: 23, peak: 69 },
      { month: 'Mar', consumption: 53400, cost: 427200, avgTemp: 26, peak: 73 },
      { month: 'Apr', consumption: 56100, cost: 448800, avgTemp: 29, peak: 76 },
      { month: 'May', consumption: 58900, cost: 471200, avgTemp: 33, peak: 80 },
    ],
    dailyPattern: [
      { hour: '00:00', usage: 45 },
      { hour: '03:00', usage: 38 },
      { hour: '06:00', usage: 58 },
      { hour: '09:00', usage: 42 },
      { hour: '12:00', usage: 48 },
      { hour: '15:00', usage: 52 },
      { hour: '18:00', usage: 75 },
      { hour: '21:00', usage: 82 },
    ],
    dailyConsumption: [
      { day: 1, consumption: 1695 }, { day: 2, consumption: 1708 }, { day: 3, consumption: 1685 },
      { day: 4, consumption: 1742 }, { day: 5, consumption: 1715 }, { day: 6, consumption: 1728 },
      { day: 7, consumption: 1702 }, { day: 8, consumption: 1698 }, { day: 9, consumption: 1722 },
      { day: 10, consumption: 1745 }, { day: 11, consumption: 1768 }, { day: 12, consumption: 1755 },
      { day: 13, consumption: 1792 }, { day: 14, consumption: 1738 }, { day: 15, consumption: 1718 },
      { day: 16, consumption: 1705 }, { day: 17, consumption: 1695 }, { day: 18, consumption: 1682 },
      { day: 19, consumption: 1665 }, { day: 20, consumption: 1642 }, { day: 21, consumption: 1688 },
      { day: 22, consumption: 1712 }, { day: 23, consumption: 1695 }, { day: 24, consumption: 1735 },
      { day: 25, consumption: 1722 }, { day: 26, consumption: 1745 }, { day: 27, consumption: 1708 },
      { day: 28, consumption: 1692 }, { day: 29, consumption: 1728 },
    ],
  },
  'Hostel': {
    currentMonth: { month: 'October 2025', consumption: 68500, cost: 548000 },
    predictedMonth: { month: 'November 2025', consumption: 65800, cost: 526400, change: -3.9 },
    monthlyData: [
      { month: 'Apr', consumption: 62300, cost: 498400, avgTemp: 28, peak: 85 },
      { month: 'May', consumption: 67800, cost: 542400, avgTemp: 32, peak: 92 },
      { month: 'Jun', consumption: 73200, cost: 585600, avgTemp: 34, peak: 98 },
      { month: 'Jul', consumption: 71500, cost: 572000, avgTemp: 30, peak: 95 },
      { month: 'Aug', consumption: 69800, cost: 558400, avgTemp: 29, peak: 93 },
      { month: 'Sep', consumption: 67200, cost: 537600, avgTemp: 28, peak: 88 },
    ],
    predictedData: [
      { month: 'Oct', consumption: 68500, cost: 548000, avgTemp: 27, peak: 90 },
      { month: 'Nov', consumption: 65800, cost: 526400, avgTemp: 25, peak: 86 },
      { month: 'Dec', consumption: 62500, cost: 500000, avgTemp: 22, peak: 82 },
      { month: 'Jan', consumption: 60200, cost: 481600, avgTemp: 20, peak: 79 },
      { month: 'Feb', consumption: 61800, cost: 494400, avgTemp: 23, peak: 81 },
      { month: 'Mar', consumption: 65300, cost: 522400, avgTemp: 26, peak: 85 },
      { month: 'Apr', consumption: 68900, cost: 551200, avgTemp: 29, peak: 89 },
      { month: 'May', consumption: 72400, cost: 579200, avgTemp: 33, peak: 93 },
    ],
    dailyPattern: [
      { hour: '00:00', usage: 65 },
      { hour: '03:00', usage: 58 },
      { hour: '06:00', usage: 72 },
      { hour: '09:00', usage: 55 },
      { hour: '12:00', usage: 62 },
      { hour: '15:00', usage: 68 },
      { hour: '18:00', usage: 88 },
      { hour: '21:00', usage: 95 },
    ],
    dailyConsumption: [
      { day: 1, consumption: 2135 }, { day: 2, consumption: 2168 }, { day: 3, consumption: 2142 },
      { day: 4, consumption: 2195 }, { day: 5, consumption: 2615 }, { day: 6, consumption: 2438 },
      { day: 7, consumption: 2152 }, { day: 8, consumption: 2125 }, { day: 9, consumption: 2148 },
      { day: 10, consumption: 2165 }, { day: 11, consumption: 2218 }, { day: 12, consumption: 2692 },
      { day: 13, consumption: 2405 }, { day: 14, consumption: 2158 }, { day: 15, consumption: 2128 },
      { day: 16, consumption: 2145 }, { day: 17, consumption: 2162 }, { day: 18, consumption: 2208 },
      { day: 19, consumption: 2658 }, { day: 20, consumption: 2472 }, { day: 21, consumption: 2138 },
      { day: 22, consumption: 2172 }, { day: 23, consumption: 2155 }, { day: 24, consumption: 2188 },
      { day: 25, consumption: 2225 }, { day: 26, consumption: 2645 }, { day: 27, consumption: 2418 },
      { day: 28, consumption: 2148 }, { day: 29, consumption: 2132 },
    ],
    floorDistribution: [
      { floor: 'Floor 1', consumption: 4800 },
      { floor: 'Floor 2', consumption: 5200 },
      { floor: 'Floor 3', consumption: 7800 },
      { floor: 'Floor 4', consumption: 8500 },
      { floor: 'Floor 5', consumption: 6400 },
      { floor: 'Floor 6', consumption: 7200 },
      { floor: 'Floor 7', consumption: 5900 },
      { floor: 'Floor 8', consumption: 7500 },
      { floor: 'Floor 9', consumption: 5200 },
      { floor: 'Floor 10', consumption: 10000 },
    ],
    predictedFloorDistribution: [
      { floor: 'Floor 1', consumption: 4600 },
      { floor: 'Floor 2', consumption: 5000 },
      { floor: 'Floor 3', consumption: 7500 },
      { floor: 'Floor 4', consumption: 8100 },
      { floor: 'Floor 5', consumption: 6150 },
      { floor: 'Floor 6', consumption: 6950 },
      { floor: 'Floor 7', consumption: 5680 },
      { floor: 'Floor 8', consumption: 7200 },
      { floor: 'Floor 9', consumption: 5000 },
      { floor: 'Floor 10', consumption: 9620 },
    ],
  },
};

export default function DashboardView({ blockName, onBack, notes, onDeleteNote, dailyConsumptionData }: DashboardViewProps) {
  const data = blockData[blockName];
  const [viewMode, setViewMode] = useState<'historical' | 'ai'>('historical');
  const [notesOpen, setNotesOpen] = useState(false);
  
  // Create a full 31-day dataset with all days on X-axis
  // Assuming we're displaying October 2025 data
  const displayMonth = 9; // October (0-indexed)
  const displayYear = 2025;
  
  const mergedDailyConsumption = Array.from({ length: 31 }, (_, i) => {
    const day = i + 1;
    // Check if there's base data for this day
    const baseData = data.dailyConsumption.find((d: any) => d.day === day);
    // Check if there's added data for this day (matching month and year)
    const addedData = dailyConsumptionData.find(d => 
      d.day === day && d.month === displayMonth && d.year === displayYear
    );
    
    // Priority: added data > base data > null
    if (addedData) {
      return { day, consumption: addedData.consumption };
    } else if (baseData) {
      return { day, consumption: baseData.consumption };
    } else {
      return { day, consumption: null };
    }
  });
  
  // Calculate total monthly consumption from daily data
  const totalMonthlyConsumption = mergedDailyConsumption.reduce((sum, day) => {
    return sum + (day.consumption || 0);
  }, 0);
  
  // Update current month consumption and cost
  const updatedCurrentMonth = {
    ...data.currentMonth,
    consumption: totalMonthlyConsumption,
    cost: totalMonthlyConsumption * 8,
  };
  
  // Calculate the change in consumption from the base data
  const baseConsumption = data.currentMonth.consumption;
  const consumptionDifference = totalMonthlyConsumption - baseConsumption;
  const percentageChange = (consumptionDifference / baseConsumption) * 100;
  
  // Update predictedData to reflect the new October consumption and adjust November prediction
  const updatedPredictedData = data.predictedData.map((item: any, index: number) => {
    if (index === 0 && item.month === 'Oct') {
      // Update October with actual consumption
      return {
        ...item,
        consumption: totalMonthlyConsumption,
        cost: totalMonthlyConsumption * 8,
      };
    }
    if (index === 1 && item.month === 'Nov') {
      // Adjust November prediction based on October's change
      // Apply 40% of October's change to November (AI learning from recent data)
      const adjustmentFactor = 0.4;
      const adjustedConsumption = Math.round(item.consumption + (consumptionDifference * adjustmentFactor));
      return {
        ...item,
        consumption: adjustedConsumption,
        cost: adjustedConsumption * 8,
      };
    }
    // Update all costs to ensure they're calculated correctly
    return {
      ...item,
      cost: item.consumption * 8,
    };
  });
  
  // Recalculate predicted month data for the card
  const updatedPredictedMonth = {
    ...data.predictedMonth,
    consumption: updatedPredictedData[1].consumption,
    cost: updatedPredictedData[1].cost,
    change: ((updatedPredictedData[1].consumption - totalMonthlyConsumption) / totalMonthlyConsumption) * 100,
  };
  
  // Update monthlyData to ensure all costs are calculated correctly
  const updatedMonthlyData = data.monthlyData.map((item: any) => ({
    ...item,
    cost: item.consumption * 8,
  }));
  
  // Update the data object with the new values
  const updatedData = {
    ...data,
    currentMonth: updatedCurrentMonth,
    predictedMonth: updatedPredictedMonth,
    predictedData: updatedPredictedData,
    monthlyData: updatedMonthlyData,
  };
  
  // Select data based on view mode
  const displayData = viewMode === 'historical' ? updatedData.monthlyData : updatedData.predictedData;
  
  // Calculate floor colors based on consumption (for Hostel)
  const getFloorColor = (consumption: number, floorData: any[]) => {
    const maxFloorConsumption = Math.max(...floorData.map((d: any) => d.consumption));
    const minFloorConsumption = Math.min(...floorData.map((d: any) => d.consumption));
    const range = maxFloorConsumption - minFloorConsumption;
    const normalized = (consumption - minFloorConsumption) / range; // 0 to 1, where 1 is highest
    
    // Generate color: darkest blue/purple for highest usage, lightest for lowest
    // Using HSL for smooth gradient
    const hue = 230; // Blue-purple hue
    const saturation = 70 + (normalized * 20); // 70-90%
    const lightness = 70 - (normalized * 40); // 70% (light) to 30% (dark)
    
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  };
  
  // Calculate peak consumption for color coding
  const maxConsumption = Math.max(...displayData.map((d: any) => d.consumption));
  const minConsumption = Math.min(...displayData.map((d: any) => d.consumption));
  
  const getConsumptionColor = (value: number) => {
    const percentage = ((value - minConsumption) / (maxConsumption - minConsumption)) * 100;
    if (percentage > 85) return 'url(#redGradient)';
    if (percentage < 25) return 'url(#greenGradient)';
    return 'url(#blueGradient)';
  };

  const getConsumptionStrokeColor = (value: number) => {
    const percentage = ((value - minConsumption) / (maxConsumption - minConsumption)) * 100;
    if (percentage > 85) return '#f87171';
    if (percentage < 25) return '#4ade80';
    return '#60a5fa';
  };

  // Create separate datasets for each color category in line chart
  const colorCodedData = displayData.map((entry: any) => {
    const percentage = ((entry.consumption - minConsumption) / (maxConsumption - minConsumption)) * 100;
    return {
      ...entry,
      highUsage: percentage > 85 ? entry.consumption : null,
      normalUsage: percentage >= 25 && percentage <= 85 ? entry.consumption : null,
      lowUsage: percentage < 25 ? entry.consumption : null,
    };
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Get the consumption value to determine color for bar chart tooltip
      const consumption = payload[0]?.value;
      let textColor = '#60a5fa'; // default blue
      
      if (consumption) {
        const percentage = ((consumption - minConsumption) / (maxConsumption - minConsumption)) * 100;
        if (percentage > 85) textColor = '#f87171'; // red
        else if (percentage < 25) textColor = '#4ade80'; // green
      }
      
      return (
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-xl">
          <p className="text-slate-300 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.name === 'consumption' ? textColor : entry.color }}>
              {entry.name}: {entry.value.toLocaleString()} kWh
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
          <h1 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            {blockName}
          </h1>
          <p className="text-slate-400 mt-2">Energy Consumption Analytics & Predictions</p>
        </motion.div>

        {/* Current & Predicted Consumption Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Current Month */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-slate-200">Current Month</CardTitle>
                  <Calendar className="w-5 h-5 text-blue-400" />
                </div>
                <CardDescription className="text-slate-400">{updatedData.currentMonth.month}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-400 mb-1">Total Consumption</p>
                    <p className="text-3xl text-slate-200">{updatedData.currentMonth.consumption.toLocaleString()} <span className="text-lg text-slate-400">kWh</span></p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 mb-1">Estimated Cost</p>
                    <p className="text-2xl text-slate-200">₹{updatedData.currentMonth.cost.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Predicted */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-purple-700/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-slate-200">AI Prediction</CardTitle>
                  <Zap className="w-5 h-5 text-purple-400" />
                </div>
                <CardDescription className="text-slate-400">{updatedData.predictedMonth.month}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-400 mb-1">Predicted Consumption</p>
                    <div className="flex items-baseline gap-3">
                      <p className="text-3xl text-slate-200">{updatedData.predictedMonth.consumption.toLocaleString()} <span className="text-lg text-slate-400">kWh</span></p>
                      <div className={`flex items-center gap-1 text-sm ${updatedData.predictedMonth.change < 0 ? 'text-green-400' : 'text-orange-400'}`}>
                        {updatedData.predictedMonth.change < 0 ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                        {Math.abs(updatedData.predictedMonth.change)}%
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 mb-1">Estimated Cost</p>
                    <p className="text-2xl text-slate-200">₹{updatedData.predictedMonth.cost.toLocaleString()}</p>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-purple-300 bg-purple-500/10 p-3 rounded-lg mt-4">
                    <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>AI model analyzed historical patterns, weather forecasts, and occupancy trends</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* View Mode Toggle Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6 flex justify-center gap-4"
        >
          <button
            onClick={() => setViewMode('historical')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
              viewMode === 'historical'
                ? 'bg-blue-500/20 border-2 border-blue-500 text-blue-400'
                : 'bg-slate-800/50 border-2 border-slate-700 text-slate-400 hover:border-slate-600'
            }`}
          >
            <Activity className="w-5 h-5" />
            <span>Historical Data</span>
          </button>
          <button
            onClick={() => setViewMode('ai')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
              viewMode === 'ai'
                ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 border-2 border-purple-500 text-purple-400'
                : 'bg-slate-800/50 border-2 border-slate-700 text-slate-400 hover:border-slate-600'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span>AI Predictions</span>
          </button>
        </motion.div>



        {/* Monthly Breakdown with Color Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <Card className={viewMode === 'ai' 
            ? 'bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-purple-700/50' 
            : 'bg-slate-900/50 border-slate-800'
          }>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-slate-200">
                    {viewMode === 'historical' ? 'Monthly Breakdown' : 'AI Predicted Monthly Breakdown'}
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    {viewMode === 'historical' 
                      ? 'Detailed consumption with usage indicators' 
                      : 'Predicted consumption with usage indicators'}
                  </CardDescription>
                </div>
                {viewMode === 'ai' && (
                  <Sparkles className="w-6 h-6 text-purple-400" />
                )}
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={displayData}>
                  <defs>
                    <linearGradient id="redGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f87171" stopOpacity={0.9}/>
                      <stop offset="100%" stopColor="#dc2626" stopOpacity={0.7}/>
                    </linearGradient>
                    <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4ade80" stopOpacity={0.9}/>
                      <stop offset="100%" stopColor="#16a34a" stopOpacity={0.7}/>
                    </linearGradient>
                    <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.9}/>
                      <stop offset="100%" stopColor="#2563eb" stopOpacity={0.7}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="consumption" radius={[8, 8, 0, 0]}>
                    {displayData.map((entry: any, index: number) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={getConsumptionColor(entry.consumption)}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-slate-400">High Usage</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                  <span className="text-slate-400">Normal Usage</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-slate-400">Low Usage</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Daily Consumption Chart - Only for Historical Data */}
        {viewMode === 'historical' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-slate-200">October 2025 - Daily Energy Consumption</CardTitle>
                <CardDescription className="text-slate-400">Day-by-day breakdown of current month</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={mergedDailyConsumption}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis 
                      dataKey="day" 
                      stroke="#94a3b8"
                      label={{ value: 'Day of Month', position: 'insideBottom', offset: -5, fill: '#94a3b8' }}
                    />
                    <YAxis 
                      stroke="#94a3b8"
                      label={{ value: 'kWh', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#0f172a', 
                        border: '1px solid #334155',
                        borderRadius: '8px'
                      }}
                      formatter={(value: number | null) => {
                        if (value === null) return ['No data', 'Consumption'];
                        return [`${value.toLocaleString()} kWh`, 'Consumption'];
                      }}
                      labelFormatter={(label) => `Day ${label}`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="consumption" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6', r: 3 }}
                      activeDot={{ r: 5 }}
                      connectNulls={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Daily Pattern & Peak Hours */}
        <div className={blockName === 'Hostel' ? 'grid md:grid-cols-2 gap-6' : 'grid gap-6'}>
          {/* Daily Usage Pattern or Floor Distribution - Only show for Hostel */}
          {blockName === 'Hostel' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className={viewMode === 'ai'
                ? 'bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-purple-700/50'
                : 'bg-slate-900/50 border-slate-800'
              }>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-slate-200">
                        {viewMode === 'ai' ? 'AI Predicted Floor-wise Distribution' : 'Floor-wise Energy Distribution'}
                      </CardTitle>
                      <CardDescription className="text-slate-400">
                        {viewMode === 'ai' ? 'Predicted energy consumption across 10 floors' : 'Current energy consumption across 10 floors'}
                      </CardDescription>
                    </div>
                    {viewMode === 'ai' && (
                      <Sparkles className="w-6 h-6 text-purple-400" />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={viewMode === 'ai' ? updatedData.predictedFloorDistribution : updatedData.floorDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ floor, consumption }) => {
                          const floorData = viewMode === 'ai' ? updatedData.predictedFloorDistribution : updatedData.floorDistribution;
                          const total = floorData.reduce((sum: number, f: any) => sum + f.consumption, 0);
                          const percentage = ((consumption / total) * 100).toFixed(1);
                          return `${floor}: ${percentage}%`;
                        }}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="consumption"
                      >
                        {(viewMode === 'ai' ? updatedData.predictedFloorDistribution : updatedData.floorDistribution).map((entry: any, index: number) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={getFloorColor(entry.consumption, viewMode === 'ai' ? updatedData.predictedFloorDistribution : updatedData.floorDistribution)} 
                          />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#0f172a', 
                          border: '1px solid #334155',
                          borderRadius: '8px'
                        }}
                        formatter={(value: number) => `${value.toLocaleString()} kWh`}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Key Metrics - side by side with pie chart for Hostel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-slate-200">Key Metrics</CardTitle>
                <CardDescription className="text-slate-400">Performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-800/50 rounded-lg">
                    <p className="text-sm text-slate-400 mb-1">Average Daily Consumption</p>
                    <p className="text-2xl text-slate-200">{Math.round(updatedData.currentMonth.consumption / 30).toLocaleString()} kWh</p>
                  </div>
                  <div className="p-4 bg-slate-800/50 rounded-lg">
                    <p className="text-sm text-slate-400 mb-1">Peak Load (Oct)</p>
                    <p className="text-2xl text-slate-200">{updatedData.predictedData[0].peak} kW</p>
                  </div>
                  <div className="p-4 bg-slate-800/50 rounded-lg">
                    <p className="text-sm text-slate-400 mb-1">Cost per kWh</p>
                    <p className="text-2xl text-slate-200">₹8.00</p>
                  </div>
                  <div className="p-4 bg-slate-800/50 rounded-lg">
                    <p className="text-sm text-slate-400 mb-1">Efficiency Score</p>
                    <p className="text-2xl text-green-400">87%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>



        {/* Notes Section - Full width below */}
        {notes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card className="bg-slate-900/50 border-slate-800">
              <Collapsible open={notesOpen} onOpenChange={setNotesOpen}>
                <CollapsibleTrigger className="w-full">
                  <CardHeader className="cursor-pointer hover:bg-slate-800/30 transition-colors rounded-t-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-400" />
                        <CardTitle className="text-slate-200">Notes ({notes.length})</CardTitle>
                      </div>
                      {notesOpen ? (
                        <ChevronUp className="w-5 h-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                    <CardDescription className="text-slate-400 text-left">Click to view additional information</CardDescription>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="pt-0">
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {notes.map((note) => (
                        <motion.div
                          key={note.id}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="relative p-4 bg-slate-800/50 rounded-lg border border-slate-700 group"
                        >
                          <Button
                            onClick={() => onDeleteNote(note.id)}
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/20 hover:text-red-400"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                          <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                            <Calendar className="w-4 h-4" />
                            <span>{note.date}</span>
                          </div>
                          <div className="text-sm text-blue-400 mb-3">
                            {note.energyConsumption} kWh
                          </div>
                          <p className="text-slate-300 text-sm leading-relaxed pr-6">{note.note}</p>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
