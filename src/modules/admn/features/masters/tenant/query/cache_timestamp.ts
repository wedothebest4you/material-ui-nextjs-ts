export type CacheTimeStampedType<T> = {
  data: T;
  cacheTimestamp: string;
};
export default function CacheTimeStamped<T>(data: T): CacheTimeStampedType<T> {
  return {
    data,
    cacheTimestamp: new Date().toISOString(),
  };
}
