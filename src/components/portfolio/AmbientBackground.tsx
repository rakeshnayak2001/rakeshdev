export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* CSS Dot Grid Background using currentColor for automatic dark/light theme support */}
      <div 
        className="absolute inset-0 opacity-[0.07] dark:opacity-[0.14]" 
        style={{
          backgroundImage: `radial-gradient(circle, currentColor 1.2px, transparent 1.2px)`,
          backgroundSize: "32px 32px",
        }}
      />
      {/* Decorative floating blur circles running on the GPU compositor via CSS transforms */}
      <div className="absolute inset-0 overflow-hidden opacity-30 dark:opacity-20 blur-[130px]">
        <div 
          className="absolute top-1/4 left-1/4 w-[35vw] h-[35vw] rounded-full bg-primary"
          style={{
            animation: "float-blob 20s infinite ease-in-out",
          }}
        />
        <div 
          className="absolute top-1/2 right-1/4 w-[40vw] h-[40vw] rounded-full bg-glow"
          style={{
            animation: "float-blob 25s infinite ease-in-out reverse",
            animationDelay: "-5s",
          }}
        />
      </div>
    </div>
  );
}
