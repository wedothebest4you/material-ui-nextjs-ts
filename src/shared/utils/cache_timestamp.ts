export default function CacheTimeStamped<T>(data: T): CacheTimeStampedType<T> {
  return {
    data,
    cacheTimestamp: new Date().toISOString(),
  };
}
