'use client';
import { useParams } from 'next/navigation';

import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from '@mui/material';

export default function NotFound() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  return (
    <div>
      <h2>Not Found</h2>
      <p>Could not find requested resource for the slug : {slug}</p>
      <Button variant="contained" onClick={() => router.back()}>
        Return
      </Button>
    </div>
  );
}
