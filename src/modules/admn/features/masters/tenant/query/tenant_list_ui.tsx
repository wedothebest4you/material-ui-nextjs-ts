'use client';
import { Typography } from '@mui/material';
import TenantService from './service';
import { Box } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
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
  const [id, SetId] = useState();

  const columns: GridColDef<TenantSchemaType>[] = [
    { field: 'id', headerName: 'Id' },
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
    <MastersWorkspace>
      <Typography variant="h3">Tenant Workspace</Typography>
      <Typography variant="caption" color="primary">
        List cached on {data.cacheTimestamp}
      </Typography>
      <Box>
        <DataGrid
          rows={data.data}
          columns={columns}
          // checkboxSelection
          // disableMultipleRowSelection
          // getRowId={(row) => row.code}
          onRowSelectionModelChange={(row) =>
            console.log(`row.ids ${{ a: 1 }}`)
          }
        />
      </Box>
    </MastersWorkspace>
  );
}
//
