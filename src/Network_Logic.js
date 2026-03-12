export const NetworkPhysics = {
  // ... (previous logic)

  // New Security Logic
  threatScenarios: {
    lateralMovement: {
      origin: "Floor 07 (Guest Wi-Fi)",
      target: "MDF Core Switch",
      type: "Unauthorized VLAN Hop",
      color: "text-red-500"
    }
  },

  calculateThreatLevel: (isBreached) => {
    return isBreached ? (Math.random() * 40 + 60).toFixed(0) : (Math.random() * 2).toFixed(0);
  }
};