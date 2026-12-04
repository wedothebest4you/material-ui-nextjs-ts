'use client';

import { Button } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function Error({ error }: { error: Error }) {
  const router = useRouter();
  return (
    <>
      <div>An error occured: {error.message}</div>
      <Button variant="contained" onClick={() => router.back()}>
        Return
      </Button>
    </>
  );
}
