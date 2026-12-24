export function homesHeated(itMw = 50, captureFrac = 0.80, homeKw = 3.0, copBoost = 4.5) {
  const capturedMw = itMw * 0.98 * captureFrac;
  // Booster heat pump adds electricity equal to captured / (copBoost - 1)
  const totalHeatMw = capturedMw * (copBoost / (copBoost - 1));
  return { capturedMw, totalHeatMw, homes: Math.floor((totalHeatMw * 1000) / Math.max(0.2, homeKw)) };
}
