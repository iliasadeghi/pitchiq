/**
 * Free-to-use photos from Unsplash (https://unsplash.com/license), served from Unsplash's
 * image CDN so they arrive resized and in modern formats. Swap an id to change a photo.
 */
export const photos = {
  stadiumNight: '1679391029864-d46f366a456b',
  flareFans: '1783335329013-a2b063f969e7',
  ballBoot: '1579952363873-27f3bade9f55',
  ballNight: '1782806007529-90a2ab4b98d9',
  trophyWall: '1770482228588-270b08d2d376',
  crowd: '1705593973313-75de7bf95b56',
  floodlight: '1431324155629-1a6deb1dec8d',
  stadiumHigh: '1489944440615-453fc2b6a9a9',
  stadiumGreen: '1706675780107-7c43cc487928',
  aerial: '1517747614396-d21a78b850e8',
  kickoff: '1574629810360-7efbbe195018',
  fansStand: '1599158150601-1417ebbaafdd',
} as const;

export type PhotoKey = keyof typeof photos;

export function photoUrl(key: PhotoKey, width: number, height?: number): string {
  const size = height ? `&h=${height}&fit=crop` : '';
  return `https://images.unsplash.com/photo-${photos[key]}?auto=format&w=${width}${size}&q=70`;
}
