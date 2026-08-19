export function AnimatedBackground() {
  return (
    <div 
      style={{ 
        position: 'absolute', 
        top: 0, left: 0, right: 0, bottom: 0, 
        overflow: 'hidden', 
        zIndex: -1, 
        pointerEvents: 'none' 
      }}
    >
      <div className="orb orb-1" style={{ top: '5%', left: '-5%', width: 400, height: 400, animationDelay: '0s', opacity: 0.3 }} />
      <div className="orb orb-2" style={{ top: '35%', right: '-10%', width: 500, height: 500, animationDelay: '-5s', opacity: 0.25 }} />
      <div className="orb orb-3" style={{ top: '65%', left: '10%', width: 450, height: 450, animationDelay: '-10s', opacity: 0.2 }} />
      <div className="orb orb-1" style={{ bottom: '-5%', right: '20%', width: 350, height: 350, animationDelay: '-15s', opacity: 0.3 }} />
    </div>
  );
}
