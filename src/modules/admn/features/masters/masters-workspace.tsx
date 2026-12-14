import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Visibility from '@mui/icons-material/Visibility';
import { Typography } from '@mui/material';
import type { GridRowId } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import { FabWithEntityRoute } from '@/shared/client';
import { Suspense } from 'react';
import { Container, Stack } from '@mui/material';

export default function MastersWorkspace({
  children,
  entityId,
  title,
  warning,
}: {
  children: React.ReactNode;
  entityId: GridRowId | undefined;
  title: string;
  warning?: string;
}) {
  return (
    <Stack>
      <Container maxWidth="sm">
        <Stack
          direction="row"
          sx={{ justifyContent: 'space-between', mt: 2, mb: 2 }}
        >
          <Stack direction={'row'} spacing={2}>
            <Suspense fallback={<div>Loading command buttons...</div>}>
              <FabWithEntityRoute action="add">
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
          </Stack>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="h4">{title}</Typography>
            <Typography variant="caption" color="warning">
              {warning}
            </Typography>
          </Stack>
        </Stack>
      </Container>
      <Container>{children}</Container>
    </Stack>
  );
}
