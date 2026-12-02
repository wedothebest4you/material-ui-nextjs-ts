import { Suspense } from 'react';
import MastersActionspace from '../masters-actionspace';
import TenantFormUI from './tenant_form_ui';
import { connection } from 'next/server';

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
  await connection();
  const rid = Math.random();
  return (
    <MastersActionspace>
      <TenantFormUI
        key={rid}
        action={action}
        entityId={'1b0a6f0261ab5e3a6dec8fbb'}
        data={{
          id: '6b0a6f0261ab5e3a6dec8fbb',
          name: 'B',
          code: 'DV',
          plan: 'Standard',
          status: 'Active',
          userLimit: 50,
        }}
      />
    </MastersActionspace>
  );
}
