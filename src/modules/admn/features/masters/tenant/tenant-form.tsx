import { Suspense } from 'react';
import MastersActionspace from '../masters-actionspace';
import TenantFormUI from './tenant_form_ui';

type TenantFormPage = PageProps<'/admn/tenant/[action]/[id]'>;

export default async function TenantForm(props: TenantFormPage) {
  return (
    <Suspense fallback={<div>Loading Tenant UI...</div>}>
      <Page {...props} />
    </Suspense>
  );
}

async function Page({ params }: TenantFormPage) {
  const { action, id } = await params;
  return (
    <MastersActionspace>
      <TenantFormUI action={action} entityId={id} data={'some data'} />
    </MastersActionspace>
  );
}
