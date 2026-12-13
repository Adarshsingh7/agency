import React from 'react';
import { isAdmin } from '@/lib/admin-auth';
import { getReelSettings } from '@/lib/reels';
import { ReelForm } from '@/components/dashboard/ReelForm';

export const dynamic = 'force-dynamic';

export default async function NewReelPage() {
  if (!(await isAdmin())) return null;
  return (
    <div className="flex flex-col gap-gutter-lg">
      <h1 className="font-display text-display-lg uppercase">New reel</h1>
      <ReelForm settings={await getReelSettings()} />
    </div>
  );
}
