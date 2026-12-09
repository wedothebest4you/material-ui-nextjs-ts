'use client';
import { Container, Stack, Typography } from '@mui/material';
import { Box } from '@mui/material';
import type { GridColDef, GridRowId } from '@mui/x-data-grid';
import { DataGrid } from '@mui/x-data-grid';
import MastersWorkspace from '../../masters-workspace';
import { useState } from 'react';
import { TenantSchemaType } from './mg_schema';
import { CacheTimeStampedType } from './cache_timestamp';

export default function TenantListUI({
  data,
}: {
  data: CacheTimeStampedType<TenantSchemaType[]>;
}) {
  // console.log(`TenantListUI : renders`);
  const [id, setId] = useState<GridRowId>();

  const columns: GridColDef<TenantSchemaType>[] = [
    // { field: 'id', headerName: 'Id' },
    {
      field: 'name',
      headerName: 'Name',
    },
    {
      field: 'code',
      headerName: 'Code',
    },
    {
      field: 'plan',
      headerName: 'Plan',
    },
    {
      field: 'status',
      headerName: 'Status',
    },
    {
      field: 'userLimit',
      headerName: 'Users',
    },
  ];
  return (
    <Container maxWidth="sm">
      <MastersWorkspace entityId={id}>
        <Stack
          direction={'row'}
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Typography variant="h4">Tenant Workspace</Typography>
          <Typography variant="caption" color="warning">
            List cached on {data.cacheTimestamp}
          </Typography>
        </Stack>
        <Box>
          <DataGrid
            rows={data.data}
            columns={columns}
            checkboxSelection
            disableMultipleRowSelection
            // getRowId={(row) => row.id}
            onRowSelectionModelChange={({ ids }) =>
              setId(ids.values().next().value)
            }
          />
        </Box>
      </MastersWorkspace>
    </Container>
  );
}
//
