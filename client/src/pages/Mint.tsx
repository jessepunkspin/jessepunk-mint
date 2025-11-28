import { useState } from "react";
import { createThirdwebClient, getContract } from "thirdweb";
import { defineChain } from "thirdweb/chains";
import { ConnectButton, TransactionButton, useActiveAccount } from "thirdweb/react";
import { claimTo } from "thirdweb/extensions/erc721";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, Wallet } from "lucide-react";
import { Link } from "wouter";

// NOTE: You need to replace this with your own Client ID from https://thirdweb.com/dashboard/settings/api-keys
const client = createThirdwebClient({ 
  clientId: "YOUR_CLIENT_ID_HERE" 
});

const contract = getContract({
  client,
  chain: defineChain(8453), // Base
  address: "0x6a0DbB7e447B8f681afbe5ec8b1573e6FaFf7ba2",
});

export default function MintPage() {
  const account = useActiveAccount();
  const [mintCount, setMintCount] = useState(1);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-background to-background -z-10" />
      
      <Link href="/">
        <button className="absolute top-6 left-6 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-display tracking-widest uppercase text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Case
        </button>
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-card border border-border p-8 rounded-lg shadow-2xl relative paper-texture"
      >
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground p-3 rounded-full shadow-lg border-4 border-background">
          <ShieldCheck className="w-8 h-8" />
        </div>

        <div className="text-center mt-6 mb-8">
          <h1 className="text-3xl font-display mb-2">Official Detective Badge</h1>
          <p className="text-muted-foreground text-sm">
            Mint your verified credentials on the Base network. 
            Required for accessing high-clearance cases.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex justify-center">
            <ConnectButton 
              client={client} 
              theme="dark"
              connectButton={{
                label: "Connect Wallet",
                style: {
                  fontFamily: "var(--font-display)",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  backgroundColor: "hsl(var(--primary))",
                  color: "hsl(var(--primary-foreground))",
                }
              }}
            />
          </div>

          {account ? (
            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-sm font-display uppercase tracking-widest text-muted-foreground">
                <span>Quantity</span>
                <div className="flex items-center gap-4 bg-black/20 px-3 py-1 rounded border border-white/5">
                  <button onClick={() => setMintCount(Math.max(1, mintCount - 1))} className="hover:text-white">-</button>
                  <span className="text-white font-sans">{mintCount}</span>
                  <button onClick={() => setMintCount(mintCount + 1)} className="hover:text-white">+</button>
                </div>
              </div>

              <TransactionButton
                transaction={() => claimTo({
                  contract,
                  to: account.address,
                  quantity: BigInt(mintCount),
                })}
                onTransactionConfirmed={(tx) => {
                  alert("Mint Successful!");
                  console.log(tx);
                }}
                onError={(error) => {
                  console.error(error);
                  alert("Mint Failed. Check console.");
                }}
                style={{
                  width: "100%",
                  fontFamily: "var(--font-display)",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  backgroundColor: "hsl(var(--secondary))",
                  color: "hsl(var(--secondary-foreground))",
                  fontWeight: "bold",
                }}
              >
                Mint Badge
              </TransactionButton>
              
              <p className="text-xs text-center text-muted-foreground/50 font-mono">
                Contract: {contract.address.slice(0,6)}...{contract.address.slice(-4)}
              </p>
            </div>
          ) : (
            <div className="text-center p-6 bg-black/20 rounded border border-dashed border-border">
              <Wallet className="w-8 h-8 mx-auto mb-2 text-muted-foreground opacity-50" />
              <p className="text-xs text-muted-foreground">Connect your wallet to proceed with verification.</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
