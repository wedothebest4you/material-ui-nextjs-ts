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
    <Stack>
      <MastersWorkspace entityId={id}>
        <Typography variant="h4">Tenant Workspace</Typography>
        <Typography variant="caption" color="warning">
          List cached on {data.cacheTimestamp}
        </Typography>
      </MastersWorkspace>
      <Container>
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
      </Container>
    </Stack>
  );
}
