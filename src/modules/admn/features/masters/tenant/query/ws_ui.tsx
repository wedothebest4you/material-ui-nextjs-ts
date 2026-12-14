'use client';

import type { GridColDef, GridRowId } from '@mui/x-data-grid';
import { DataGrid } from '@mui/x-data-grid';
import MastersWorkspace from '../../masters-workspace';
import { useState } from 'react';
import { TenantSchemaType } from './mg_schema';
import { CacheTimeStampedType } from '@/shared/types';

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
      flex: 3,
    },
    {
      field: 'code',
      headerName: 'Code',
      flex: 2,
    },
    {
      field: 'plan',
      headerName: 'Plan',
      flex: 1.5,
    },
    {
      field: 'userLimit',
      headerName: 'Users',
      flex: 1.5,
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
    },
  ];
  return (
    <MastersWorkspace
      entityId={id}
      title="Tenant Workspace"
      warning={`List cached on ${data.cacheTimestamp}`}
    >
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
    </MastersWorkspace>
  );
}
