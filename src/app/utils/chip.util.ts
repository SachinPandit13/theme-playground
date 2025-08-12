// export interface ScoreColor {
//   value: number;
//   color: string;
// }

// // Background color function
// export function getColorForValue(value: number): string {
//   if (value > 90) return 'var(--color-green-bg)';
//   if (value > 75) return 'var(--color-blue-bg)';
//   if (value > 60) return 'var(--color-orange-bg)';
//   if (value > 40) return 'var(--color-yellow-bg)';
//   return 'var(--color-red-bg)';
// }

// // Text color function
// export function getTextColorForValue(value: number): string {
//   if (value > 90) return 'var(--color-green-text)';
//   if (value > 75) return 'var(--color-blue-text)';
//   if (value > 60) return 'var(--color-orange-text)';
//   if (value > 40) return 'var(--color-yellow-text)';
//   return 'var(--color-red-text)';
// }

export interface ScoreColor {
  value: number;
  color: string;
}


export function getColorForValue(value: number): string {
  if (value > 90) return 'var(--color-green-bg)';
  if (value > 75) return 'var(--color-blue-bg)';
  if (value > 60) return 'var(--color-orange-bg)';
  if (value > 40) return 'var(--color-yellow-bg)';
  return 'var(--color-red-bg)';
}


export function getTextColorForValue(value: number): string {
  if (value > 90) return 'var(--color-green-text)';
  if (value > 75) return 'var(--color-blue-text)';
  if (value > 60) return 'var(--color-orange-text)';
  if (value > 40) return 'var(--color-yellow-text)';
  return 'var(--color-red-text)';
}
