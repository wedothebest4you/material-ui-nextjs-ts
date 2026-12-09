'use client';

import { useFormStatus } from 'react-dom';
import SaveIcon from '@mui/icons-material/Save';
import Fab from '@mui/material/Fab';
import { CrudActions } from '../../types';
import { useFormState } from 'react-hook-form';

export default function ServerActionSubmit({
  action,
}: {
  action: CrudActions;
}) {
  const { pending } = useFormStatus();
  const { isDirty } = useFormState();
  return (
    <Fab
      size="medium"
      color="primary"
      disabled={pending || action === 'view' || !isDirty}
      type="submit"
    >
      <SaveIcon />
    </Fab>
  );
}
