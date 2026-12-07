import { Suspense } from 'react';
import MastersActionspace from '../../masters-actionspace';
import TenantFormUI from './tenant_form_ui';
import TenantService from './service';
import { CrudActions } from '@/src/shared';
type TenantFormPage = PageProps<'/admn/tenant/[action]/[id]'>;

export default async function TenantForm(props: TenantFormPage) {
  return (
    <Suspense fallback={<div>Loading Tenant UI...</div>}>
      <Page {...props} />
    </Suspense>
  );
}

async function Page({ params }: TenantFormPage) {
  const { action, id } = (await params) as {
    action: CrudActions;
    id: string;
  };
  let addForm, otherForm;
  if (action === 'add') {
    addForm = <TenantFormUI action={action} />;
  } else {
    const doc = await TenantService.getTenant(id);

    otherForm = (
      <TenantFormUI
        key={doc.id}
        action={action}
        entityId={doc.id}
        data={{
          id: doc.id,
          name: doc.name,
          code: doc.code,
          plan: doc.plan,
          status: doc.status,
          userLimit: doc.userLimit,
        }}
      />
    );
  }

  return (
    <MastersActionspace>
      {action === 'add' && addForm}
      {action !== 'add' && otherForm}
    </MastersActionspace>
  );
}
