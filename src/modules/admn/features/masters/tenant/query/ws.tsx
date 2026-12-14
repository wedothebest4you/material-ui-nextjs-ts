import TenantService from './service';
import TenantListUI from './ws_ui';
import { Suspense } from 'react';

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    query?: string;
  }>;
}) {
  return (
    <Suspense fallback={<div>Loading tenant list</div>}>
      <TenantList searchParams={searchParams} />
    </Suspense>
  );
}

async function TenantList({
  searchParams,
}: {
  searchParams: Promise<{
    query?: string;
  }>;
}) {
  const { query } = await searchParams;

  const docs = await TenantService.getActiveTenants();
  return <TenantListUI data={docs} />;
}
//
