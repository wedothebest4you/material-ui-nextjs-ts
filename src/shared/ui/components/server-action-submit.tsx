'use client';

import { useFormStatus } from 'react-dom';
import SaveIcon from '@mui/icons-material/Save';
import Fab from '@mui/material/Fab';
import { CrudActions } from '../../types';

export default function ServerActionSubmit({
  action,
}: {
  action: CrudActions;
}) {
  const { pending } = useFormStatus();
  return (
    <Fab
      size="medium"
      color="primary"
      disabled={pending || action === 'view'}
      type="submit"
    >
      <SaveIcon />
    </Fab>
  );
}
