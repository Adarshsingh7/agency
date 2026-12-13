import React from 'react';
import { isAdmin } from '@/lib/admin-auth';
import { getReelSettings } from '@/lib/reels';
import { connections } from '@/lib/reel-publish';
import { ReelSettingsForm } from '@/components/dashboard/ReelSettingsForm';

export const dynamic = 'force-dynamic';

export default async function ReelSettingsPage() {
  if (!(await isAdmin())) return null;
  return (
    <div className="flex flex-col gap-gutter-lg">
      <h1 className="font-display text-display-lg uppercase">Reel settings</h1>
      <p className="font-body text-body-md">
        Connections:{' '}
        {Object.entries(connections())
          .map(([name, ok]) => `${name} ${ok ? '✓' : '✗'}`)
          .join(' · ')}
      </p>
      <ReelSettingsForm settings={await getReelSettings()} />
    </div>
  );
}
