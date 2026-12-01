import type { GridRowId } from '@mui/x-data-grid';

type FabWithEntityRouteProps =
  | {
      action: 'add';
      entityId?: undefined;
      children: React.ReactNode;
    }
  | {
      action: 'edit' | 'delete' | 'view';
      entityId: GridRowId | undefined;
      children: React.ReactNode;
    };

export default FabWithEntityRouteProps;
