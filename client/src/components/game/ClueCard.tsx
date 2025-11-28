import { motion } from "framer-motion";
import { Clue, Skill } from "@/lib/game-data";
import { Search, Lock, FileText, HardDrive, Eye, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface ClueCardProps {
  clue: Clue;
  onInvestigate: (clue: Clue) => void;
  playerSkill: Skill;
}

export function ClueCard({ clue, onInvestigate, playerSkill }: ClueCardProps) {
  const canInvestigate = !clue.requiredSkill || clue.requiredSkill === playerSkill;

  const getIcon = () => {
    switch (clue.type) {
      case "digital": return <HardDrive className="w-6 h-6" />;
      case "witness": return <Eye className="w-6 h-6" />;
      case "document": return <FileText className="w-6 h-6" />;
      default: return <Search className="w-6 h-6" />;
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, rotate: (Math.random() - 0.5) * 5 }}
      animate={{ opacity: 1, scale: 1, rotate: clue.revealed ? 0 : (Math.random() - 0.5) * 5 }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
      onClick={() => canInvestigate && !clue.revealed && onInvestigate(clue)}
      className={cn(
        "relative w-48 h-64 p-4 rounded-sm shadow-md cursor-pointer transition-colors duration-300 flex flex-col paper-texture",
        clue.revealed 
          ? "bg-[#f5f5f0] text-gray-900 border border-gray-300" 
          : "bg-[#2a2a2a] text-gray-100 border-2 border-dashed border-gray-600",
        !canInvestigate && !clue.revealed && "opacity-70 cursor-not-allowed"
      )}
    >
      {/* Pin at top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-600 shadow-sm border border-red-800 z-20" />

      <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
        {clue.revealed ? (
          <>
            <div className="text-red-800 opacity-80">{getIcon()}</div>
            <h4 className="font-display text-lg font-bold leading-tight">{clue.label}</h4>
            <p className="font-sans text-sm text-gray-700 italic leading-snug">"{clue.description}"</p>
          </>
        ) : (
          <>
            <div className="text-gray-500">{getIcon()}</div>
            <h4 className="font-display text-lg text-gray-400">Unexplored Lead</h4>
            
            {clue.requiredSkill && (
              <div className={cn(
                "mt-2 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider border",
                canInvestigate ? "text-green-400 border-green-900 bg-green-900/20" : "text-red-400 border-red-900 bg-red-900/20"
              )}>
                Requires: {clue.requiredSkill}
              </div>
            )}
          </>
        )}
      </div>

      {!clue.revealed && canInvestigate && (
         <div className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/40 transition-colors rounded-sm group">
            <span className="opacity-0 group-hover:opacity-100 font-display text-white bg-black px-3 py-1 text-sm transform -rotate-3">Investigate</span>
         </div>
      )}
    </motion.div>
  );
}
