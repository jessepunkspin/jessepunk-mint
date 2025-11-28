import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { generateCase, CHARACTERS, Case, Character, Suspect, Clue } from "@/lib/game-data";
import { CharacterSelect } from "@/components/game/CharacterSelect";
import { ClueCard } from "@/components/game/ClueCard";
import { motion, AnimatePresence } from "framer-motion";
import bgImage from "@assets/generated_images/dark_noir_detective_desk_background.png";
import { Search, CheckCircle, XCircle, AlertCircle, FileQuestion, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Link } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Game() {
  const [currentCase, setCurrentCase] = useState<Case | null>(null);
  const [playerChar, setPlayerChar] = useState<Character | null>(null);
  const [gameState, setGameState] = useState<"start" | "briefing" | "investigate" | "solved">("start");
  const [selectedSuspect, setSelectedSuspect] = useState<Suspect | null>(null);
  const [isAccuseOpen, setIsAccuseOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Init empty case
  }, []);

  const startGame = () => {
    setCurrentCase(generateCase());
    setGameState("briefing");
  };

  const selectCharacter = (char: Character) => {
    setPlayerChar(char);
    setGameState("investigate");
  };

  const handleInvestigate = (clue: Clue) => {
    if (!currentCase) return;

    const updatedClues = currentCase.clues.map(c => 
      c.id === clue.id ? { ...c, revealed: true } : c
    );

    setCurrentCase({ ...currentCase, clues: updatedClues });
    
    // Visual feedback
    toast({
      title: "Clue Uncovered!",
      description: clue.description,
      className: "bg-[#f5f5f0] text-black border-2 border-black font-display",
    });
  };

  const handleAccuse = () => {
    if (!currentCase || !selectedSuspect) return;
    
    const isCorrect = selectedSuspect.isGuilty;
    
    setCurrentCase({ ...currentCase, solved: isCorrect });
    setGameState("solved");
    setIsAccuseOpen(false);
  };

  // Background style
  const bgStyle = {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <div className="min-h-screen text-foreground font-sans overflow-x-hidden" style={bgStyle}>
      {/* Header */}
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-md p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Search className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-display tracking-wider text-white">NOIR MYSTERIES</h1>
        </div>
        {playerChar && (
          <div className="flex items-center gap-3">
             <img src={playerChar.image} className="w-8 h-8 rounded-full border border-white/20" />
             <span className="text-sm font-bold text-gray-300 hidden sm:inline">{playerChar.name}</span>
          </div>
        )}
      </header>

      <main className="container mx-auto py-8 px-4 min-h-[calc(100vh-80px)] flex flex-col">
        
        {/* STATE: START */}
        {gameState === "start" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl bg-black/60 backdrop-blur-sm p-12 border border-white/10 rounded-lg shadow-2xl"
            >
              <h2 className="text-6xl font-display mb-6 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">COLD CASE</h2>
              <p className="text-xl text-gray-400 mb-8 font-light">
                A procedural detective experience. Gather clues, connect the dots, solve the crime.
              </p>
              <Button 
                size="lg" 
                onClick={startGame}
                className="text-xl px-8 py-6 font-display uppercase tracking-widest bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all hover:scale-105"
              >
                Open New Case
              </Button>
              
              <Link href="/mint">
                <Button 
                  variant="outline"
                  className="mt-4 ml-4 border-white/20 text-white hover:bg-white/10 font-display uppercase tracking-widest"
                >
                  Mint Detective Badge
                </Button>
              </Link>
            </motion.div>
          </div>
        )}

        {/* STATE: BRIEFING (Character Select) */}
        {gameState === "briefing" && currentCase && (
          <div className="flex-1 flex flex-col">
            <div className="text-center mb-12">
              <motion.span 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="inline-block bg-yellow-900/30 text-yellow-500 px-4 py-1 rounded-full border border-yellow-700/50 mb-4 font-mono text-sm"
              >
                CASE FILE #{currentCase.id.substring(0, 6).toUpperCase()}
              </motion.span>
              <h2 className="text-4xl font-display text-white mb-4">{currentCase.title}</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">{currentCase.description}</p>
            </div>
            
            <h3 className="text-center text-xl font-display text-primary mb-8 uppercase tracking-widest">Select Investigator</h3>
            <CharacterSelect characters={CHARACTERS} onSelect={selectCharacter} />
          </div>
        )}

        {/* STATE: INVESTIGATE */}
        {gameState === "investigate" && currentCase && playerChar && (
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left Panel: Suspects */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-card/80 backdrop-blur border border-border p-4 rounded-sm paper-shadow">
                <h3 className="font-display text-lg border-b border-white/10 pb-2 mb-4 text-red-500 flex items-center gap-2">
                  <Users className="w-4 h-4" /> Suspects
                </h3>
                <div className="space-y-4">
                  {currentCase.suspects.map(suspect => (
                     <div 
                      key={suspect.id} 
                      className={cn(
                        "p-3 bg-black/40 border border-white/5 rounded cursor-pointer hover:bg-white/5 transition-colors",
                        selectedSuspect?.id === suspect.id && "border-primary bg-primary/10"
                      )}
                      onClick={() => setSelectedSuspect(suspect)}
                     >
                       <div className="font-bold text-gray-200">{suspect.name}</div>
                       <div className="text-xs text-gray-500 mt-1">Motive: {suspect.motive}</div>
                     </div>
                  ))}
                </div>
                
                <Button 
                  className="w-full mt-6 font-display uppercase tracking-widest" 
                  variant="destructive"
                  disabled={!selectedSuspect}
                  onClick={() => setIsAccuseOpen(true)}
                >
                  Accuse Suspect
                </Button>
              </div>
              
              {/* Character Ability Badge */}
              <div className="bg-card/50 border border-dashed border-white/20 p-4 rounded flex items-center gap-3">
                <div className="p-2 bg-secondary/20 rounded-full text-secondary">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase">Active Ability</div>
                  <div className="font-bold text-secondary capitalize">{playerChar.skill} Expert</div>
                </div>
              </div>
            </div>

            {/* Main Board: Clues */}
            <div className="lg:col-span-3">
               <div className="bg-[url('https://www.transparenttextures.com/patterns/cork-board.png')] bg-repeat rounded-lg p-8 min-h-[600px] relative shadow-inner border-[12px] border-[#463020]">
                 {/* String connectors could go here as SVG overlays */}
                 
                 <div className="flex flex-wrap gap-6 justify-center items-start content-start">
                    <AnimatePresence>
                      {currentCase.clues.map((clue) => (
                        <ClueCard 
                          key={clue.id} 
                          clue={clue} 
                          playerSkill={playerChar.skill}
                          onInvestigate={handleInvestigate} 
                        />
                      ))}
                    </AnimatePresence>
                 </div>
               </div>
            </div>

          </div>
        )}

        {/* STATE: SOLVED */}
        {gameState === "solved" && currentCase && (
          <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4">
             <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-lg w-full bg-card border border-border p-8 rounded-lg text-center shadow-2xl"
             >
                {currentCase.solved ? (
                  <>
                    <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
                    <h2 className="text-4xl font-display text-white mb-2">CASE CLOSED</h2>
                    <p className="text-xl text-gray-400 mb-8">Justice has been served. Excellent work, detective.</p>
                  </>
                ) : (
                  <>
                    <XCircle className="w-24 h-24 text-red-600 mx-auto mb-6" />
                    <h2 className="text-4xl font-display text-white mb-2">WRONG SUSPECT</h2>
                    <p className="text-xl text-gray-400 mb-8">The real culprit escaped. The trail has gone cold.</p>
                  </>
                )}
                
                <Button onClick={() => setGameState("start")} size="lg" className="w-full font-display uppercase">
                  Back to HQ
                </Button>
             </motion.div>
          </div>
        )}

      </main>

      {/* Accusation Modal */}
      <Dialog open={isAccuseOpen} onOpenChange={setIsAccuseOpen}>
        <DialogContent className="bg-[#1a1a1a] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-red-500">Final Accusation</DialogTitle>
            <DialogDescription>
              Are you sure you want to accuse <span className="font-bold text-white">{selectedSuspect?.name}</span>? 
              This will end the investigation.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="bg-black/50 p-4 rounded border border-white/5">
               <p className="text-sm text-gray-400 italic">"I've reviewed the evidence, and there is only one conclusion..."</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAccuseOpen(false)} className="border-white/10 hover:bg-white/5 hover:text-white">Cancel</Button>
            <Button variant="destructive" onClick={handleAccuse} className="font-display tracking-widest">ACCUSE</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
