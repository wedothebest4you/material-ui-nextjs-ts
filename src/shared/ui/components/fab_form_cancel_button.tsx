'use client';

import { useFormContext, useFormState } from 'react-hook-form';
import Fab from '@mui/material/Fab';
import CancelIcon from '@mui/icons-material/Cancel';

export default function FabCancelButton() {
  const { isDirty } = useFormState();
  const { reset } = useFormContext();

  return (
    <Fab
      size="medium"
      color="primary"
      onClick={() => reset()}
      disabled={!isDirty}
    >
      <CancelIcon />
    </Fab>
  );
}
