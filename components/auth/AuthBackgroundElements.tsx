"use client";

export default function AuthBackgroundElements() {
  return (
    <>
      {/* Simple background effects without animations */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -left-[10%] -top-[20%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-[50px]" />
        <div className="absolute -right-[10%] -bottom-[20%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-[50px]" />
      </div>
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#888_1px,transparent_1px),linear-gradient(to_bottom,#888_1px,transparent_1px)]" 
        style={{ backgroundSize: '40px 40px' }}
      />
    </>
  );
} 