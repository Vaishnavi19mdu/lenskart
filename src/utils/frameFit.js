// FrameFit — Compatibility scoring & human-readable match explanation.
// Uses the exact formula requested:
//   score = 100 - |Δlens| * 3 - |Δbridge| * 2 - |Δtemple| * 1, clamped [0, 100]

export function calculateFrameScore(user, frame) {
  let score = 100;

  score -= Math.abs(user.preferredLensWidth - frame.lensWidth) * 3;
  score -= Math.abs(user.preferredBridgeWidth - frame.bridgeWidth) * 2;
  score -= Math.abs(user.preferredTempleLength - frame.templeLength) * 1;

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function analyzeFrameFit(user, frame) {
  const score = calculateFrameScore(user, frame);
  const lensDiff = frame.lensWidth - user.preferredLensWidth;
  const bridgeDiff = frame.bridgeWidth - user.preferredBridgeWidth;
  const templeDiff = frame.templeLength - user.preferredTempleLength;

  let tier = 'Fair Match';
  let tierColor = 'text-amber-700 bg-amber-50 border-amber-200';
  if (score >= 92) {
    tier = 'Exceptional Fit';
    tierColor = 'text-emerald-800 bg-emerald-50 border-emerald-200';
  } else if (score >= 82) {
    tier = 'Strong Match';
    tierColor = 'text-neutral-900 bg-neutral-100 border-neutral-300';
  } else if (score < 70) {
    tier = 'Relaxed / Alternate Fit';
    tierColor = 'text-neutral-600 bg-neutral-50 border-neutral-200';
  }

  const notes = [];
  if (Math.abs(lensDiff) === 0) notes.push('exact lens width');
  else if (Math.abs(lensDiff) <= 1) notes.push(`near-exact lens width (${lensDiff > 0 ? '+' : ''}${lensDiff} mm)`);
  else if (lensDiff > 0) notes.push(`${lensDiff} mm wider lens for broader coverage`);
  else notes.push(`${Math.abs(lensDiff)} mm narrower lens for a compact look`);

  if (Math.abs(bridgeDiff) === 0) notes.push('exact nose-bridge alignment');
  else if (Math.abs(bridgeDiff) <= 1) notes.push(`balanced bridge (${bridgeDiff > 0 ? '+' : ''}${bridgeDiff} mm)`);
  else if (bridgeDiff > 0) notes.push(`${bridgeDiff} mm wider bridge`);
  else notes.push(`${Math.abs(bridgeDiff)} mm snugger bridge`);

  if (Math.abs(templeDiff) <= 2) notes.push('comfortable temple reach');
  else if (templeDiff > 0) notes.push(`${templeDiff} mm longer temple arm`);
  else notes.push(`${Math.abs(templeDiff)} mm shorter temple arm`);

  const explanation = `Matched with ${notes.join(', ')}.`;

  return {
    score,
    tier,
    tierColor,
    lensDiff,
    bridgeDiff,
    templeDiff,
    explanation,
  };
}

export function formatDelta(diff) {
  if (diff === 0) return 'Exact';
  return `${diff > 0 ? '+' : ''}${diff} mm`;
}

export const FIT_PRESETS = [
  { id: 'petite', label: 'Petite / Narrow', preferredLensWidth: 47, preferredBridgeWidth: 18, preferredTempleLength: 140 },
  { id: 'medium', label: 'Medium Classic', preferredLensWidth: 51, preferredBridgeWidth: 19, preferredTempleLength: 145 },
  { id: 'wide', label: 'Wide / Bold', preferredLensWidth: 55, preferredBridgeWidth: 18, preferredTempleLength: 148 },
];
