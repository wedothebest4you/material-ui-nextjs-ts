import { Box, Stack, Typography } from '@mui/material';
import { FabBackButton, ServerActionSubmit } from '@/src/shared/client';
import { CrudActions } from '@/src/shared';
import { ActionState } from '@/src/shared';
import { ReactNode } from 'react';
import FabCancelButton from '@/src/shared/ui/components/fab_form_cancel_button';
import Container from '@mui/material/Container';

export default function MastersActionspace({
  state,
  action,
  isDirty,
  children,
}: {
  state: ActionState;
  action: CrudActions;
  isDirty: boolean;
  children: ReactNode;
}) {
  return (
    <Container maxWidth="sm" sx={{ mt: 2, mb: 2 }}>
      <Stack>
        <Stack direction={'row'} sx={{ justifyContent: 'space-between' }}>
          <Stack direction={'row'} spacing={5}>
            <FabBackButton />
            <FabCancelButton />
            <ServerActionSubmit action={action} />
          </Stack>
          <Stack>
            <Typography variant="h4">{action} Tenant</Typography>
          </Stack>
        </Stack>

        {/* <Stack direction="row" spacing={5} sx={{ justifyContent: 'flex-start' }}>
      </Stack> */}
        {/* <Stack direction="row" sx={{ justifyContent: 'center' }}>
        <Typography variant="h4">{action} Tenant</Typography>
      </Stack> */}
        {/* <Box sx={{ fle }}></Box> */}
        <Stack spacing={1}>
          {state.status === 'error' && state.kind && (
            <>
              <Typography variant="subtitle1" color="error">
                {state.kind}
              </Typography>
              <Typography variant="subtitle2" color="error">
                {state.message}
              </Typography>
            </>
          )}
          {state.status !== 'error' && state.message && (
            <Typography variant="subtitle1" color="primary">
              {state.message}
            </Typography>
          )}
        </Stack>
        <Stack> {children}</Stack>
      </Stack>
    </Container>
  );
}
