export const monthMap: string[] = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function formatDate(date: Date): string {
  return `${date.getDate()} ${monthMap[date.getMonth()]} ${date.getFullYear()}`;
}
