import { Box, Stack, Typography } from '@mui/material';
import { FabBackButton, ServerActionSubmit } from '@/src/shared/client';
import { CrudActions } from '@/src/shared';
import { ActionState } from '@/src/shared';

export default function MastersWorkspace({
  state,
  action,
}: {
  state: ActionState<never>;
  action: CrudActions;
}) {
  return <Stack direction="row" sx={{ justifyContent: 'center' }}>
              <Typography variant="h4">{action} Tenant</Typography>
          </Stack>
          <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
            <FabBackButton />
            <ServerActionSubmit action={action} />
          </Stack>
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
</>
  
}
