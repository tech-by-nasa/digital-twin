// Update the motion.div inside FloorNode:
{active && (
  <motion.div 
    animate={isBreached && floorNumber <= 7 ? 
      { scale: [1, 2, 1], backgroundColor: ['#ef4444', '#7f1d1d', '#ef4444'] } : 
      { scale: [1, 1.5, 1] }
    }
    // ... rest of animation
    className={`w-2 h-2 rounded-full ${isBreached && floorNumber <= 7 ? 'bg-red-500' : isMDF ? 'bg-yellow-400' : 'bg-cyan-400'}`}
  />
)}