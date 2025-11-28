import { Character } from "@/lib/game-data";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CharacterSelectProps {
  characters: Character[];
  onSelect: (char: Character) => void;
}

export function CharacterSelect({ characters, onSelect }: CharacterSelectProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto p-8">
      {characters.map((char, idx) => (
        <motion.div
          key={char.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          whileHover={{ y: -5 }}
          className="group relative bg-card border border-border rounded-lg overflow-hidden cursor-pointer hover:shadow-[0_0_30px_rgba(180,0,0,0.2)] transition-all"
          onClick={() => onSelect(char)}
        >
          <div className="aspect-[4/5] relative overflow-hidden">
            <img 
              src={char.image} 
              alt={char.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-display text-primary-foreground mb-1">{char.name}</h3>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded">
                  {char.role}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-secondary bg-secondary/10 px-2 py-1 rounded">
                  Skill: {char.skill}
                </span>
              </div>
              <p className="text-sm text-gray-400 font-sans leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all">
                {char.description}
              </p>
            </div>
          </div>
          
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
             <div className="bg-primary text-primary-foreground px-4 py-2 font-display text-sm shadow-lg transform rotate-3">
               SELECT
             </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
