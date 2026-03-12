export const NetworkPhysics = {
  calculateLatency: (floor) => {
    const baseLatency = 2; // ms
    const floorPenalty = floor * 0.5; // Signal travel time
    const jitter = Math.random() * 5;
    return (baseLatency + floorPenalty + jitter).toFixed(2);
  },
  
  simulatePacketLoss: (isHighTraffic) => {
    const threshold = isHighTraffic ? 0.05 : 0.001; 
    return Math.random() < threshold;
  },

  handshakeSteps: [
    "SYN (Hey, you there?)",
    "SYN-ACK (Yeah, I'm here!)",
    "ACK (Cool, let's talk!)"
  ]
};