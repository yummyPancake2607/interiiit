import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Building2, Home, Users, Hotel, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { format } from 'date-fns';

interface AddDataDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddNote: (blockName: string, date: string, energyConsumption: string, note: string) => void;
}

const blocks = [
  {
    name: 'Academic Block',
    icon: Building2,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    hoverColor: 'hover:border-blue-500/50',
  },
  {
    name: 'Administrative Block',
    icon: Home,
    color: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
    hoverColor: 'hover:border-cyan-500/50',
  },
  {
    name: 'Residential Block',
    icon: Users,
    color: 'from-violet-500 to-violet-600',
    bgColor: 'bg-violet-500/10',
    borderColor: 'border-violet-500/30',
    hoverColor: 'hover:border-violet-500/50',
  },
  {
    name: 'Hostel',
    icon: Hotel,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    hoverColor: 'hover:border-purple-500/50',
  },
];

export default function AddDataDialog({ open, onOpenChange, onAddNote }: AddDataDialogProps) {
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [energyConsumption, setEnergyConsumption] = useState('');
  const [externalInput, setExternalInput] = useState('');

  const handleClose = () => {
    setSelectedBlock(null);
    setSelectedDate(new Date());
    setEnergyConsumption('');
    setExternalInput('');
    onOpenChange(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save the note if there's external input
    if (selectedBlock && selectedDate) {
      const dateString = selectedDate.toISOString();
      onAddNote(selectedBlock, dateString, energyConsumption, externalInput);
    }

    // Show success message and close
    handleClose();
  };

  const handleBack = () => {
    setSelectedBlock(null);
    setSelectedDate(new Date());
    setEnergyConsumption('');
    setExternalInput('');
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-slate-900 border-slate-800 text-slate-200 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-slate-200">
            {selectedBlock ? `Add Data - ${selectedBlock}` : 'Add Energy Data'}
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            {selectedBlock 
              ? `Enter energy consumption data for ${selectedBlock} on ${selectedDate?.toLocaleDateString() || 'selected date'}`
              : 'Select a block to add energy consumption data'
            }
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {!selectedBlock ? (
            <motion.div
              key="block-selection"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4"
            >
              {blocks.map((block) => {
                const Icon = block.icon;
                return (
                  <motion.button
                    key={block.name}
                    onClick={() => setSelectedBlock(block.name)}
                    className={`relative p-6 rounded-lg border ${block.bgColor} ${block.borderColor} ${block.hoverColor} transition-all duration-300 text-left group`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${block.color}`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg text-slate-200 group-hover:text-white transition-colors">
                            {block.name}
                          </h3>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-slate-200 transition-colors" />
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <motion.form
              key="data-entry"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleSubmit}
              className="space-y-6 py-4"
            >
              <div className="space-y-2">
                <Label className="text-slate-300">
                  Select Date <span className="text-red-400">*</span>
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-slate-100"
                    >
                      <CalendarIcon className="mr-2 w-4 h-4" />
                      {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-slate-900 border-slate-700">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      initialFocus
                      className="bg-slate-900 text-slate-200"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="energyConsumption" className="text-slate-300">
                  Energy Consumption (kWh) <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="energyConsumption"
                  type="number"
                  step="0.01"
                  placeholder="Enter energy consumption in kWh"
                  value={energyConsumption}
                  onChange={(e) => setEnergyConsumption(e.target.value)}
                  required
                  className="bg-slate-800 border-slate-700 text-slate-200 placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="externalInput" className="text-slate-300">
                  Additional Notes <span className="text-slate-500">(Optional)</span>
                </Label>
                <Textarea
                  id="externalInput"
                  placeholder="Add any additional information about this day's consumption..."
                  value={externalInput}
                  onChange={(e) => setExternalInput(e.target.value)}
                  rows={4}
                  className="bg-slate-800 border-slate-700 text-slate-200 placeholder:text-slate-500 focus:border-blue-500 resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-4">
                <Button
                  type="button"
                  onClick={handleBack}
                  variant="outline"
                  className="bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-slate-200"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                >
                  Submit Data
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
