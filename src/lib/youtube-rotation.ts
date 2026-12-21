const DAY_MS = 86_400_000;
// Asia/Kolkata observes UTC+05:30 year-round.
const IST_OFFSET_MS = 330 * 60_000;

export function kolkataDay(now: number) {
  const localTime = now + IST_OFFSET_MS;
  return {
    day: Math.floor(localTime / DAY_MS),
    untilMidnight: DAY_MS - (localTime % DAY_MS),
  };
}

export function rotateHomepageVideos<T extends { is_featured?: boolean }>(
  videos: readonly T[],
  day: number,
) {
  // Keep CMS order within each group. The API's automatic first pick isn't a pin.
  const pinned = videos.filter((video) => video.is_featured);
  const rotating = videos.filter((video) => !video.is_featured);
  if (rotating.length < 2) return [...pinned, ...rotating];

  const start = day % rotating.length;
  return [...pinned, ...rotating.slice(start), ...rotating.slice(0, start)];
}
