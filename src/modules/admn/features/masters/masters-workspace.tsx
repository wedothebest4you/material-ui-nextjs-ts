import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Visibility from '@mui/icons-material/Visibility';
import type { GridRowId } from '@mui/x-data-grid';

import Box from '@mui/material/Box';
import { FabWithEntityRoute } from '@/shared/client';
import { Suspense } from 'react';

export default function MastersWorkspace({
  children,
  entityId,
}: {
  children: React.ReactNode;
  entityId: GridRowId | undefined;
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        ml: 2,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          gap: 5,
          mt: 1,
          ml: 1,
        }}
      >
        <Suspense fallback={<div>Loading command buttons...</div>}>
          <FabWithEntityRoute action="add" entityId={undefined}>
            <AddIcon />
          </FabWithEntityRoute>
          <FabWithEntityRoute action="view" entityId={entityId}>
            <Visibility />
          </FabWithEntityRoute>
          <FabWithEntityRoute action="edit" entityId={entityId}>
            <EditIcon />
          </FabWithEntityRoute>
          <FabWithEntityRoute action="delete" entityId={entityId}>
            <DeleteIcon />
          </FabWithEntityRoute>
        </Suspense>
      </Box>
      <Suspense fallback={<div>Loading Context label...</div>}>
        {children}
      </Suspense>
    </Box>
  );
}
