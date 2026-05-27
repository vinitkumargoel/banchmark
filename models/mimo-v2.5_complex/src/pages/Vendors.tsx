import { useMemo } from 'react';
import { differenceInDays } from 'date-fns';
import { useEntitiesStore } from '../stores/useEntitiesStore';
import { useUrlState } from '../hooks/useUrlState';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import type { VendorTier } from '../types';

const tierVariant: Record<VendorTier, 'danger' | 'warning' | 'info' | 'default'> = {
  critical: 'danger',
  high: 'warning',
  medium: 'info',
  low: 'default',
};

export default function Vendors() {
  const vendors = useEntitiesStore((s) => s.vendors);
  const people = useEntitiesStore((s) => s.people);
  const [search] = useUrlState<string>({ param: 'q', defaultValue: '' });

  const filteredVendors = useMemo(() => {
    if (!search) return vendors;
    const q = search.toLowerCase();
    return vendors.filter((v) => v.name.toLowerCase().includes(q));
  }, [vendors, search]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Vendors</h1>
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">{filteredVendors.length} vendors</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {filteredVendors.map((vendor) => {
          const owner = people.find((p) => p.id === vendor.ownerId);
          const daysUntilRenewal = differenceInDays(new Date(vendor.contractEnd), new Date());
          const isRenewalSoon = daysUntilRenewal <= 30 && daysUntilRenewal > 0;

          return (
            <div
              key={vendor.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{vendor.name}</h3>
                <Badge variant={tierVariant[vendor.tier]}>{vendor.tier}</Badge>
              </div>
              <div className="text-[12px] text-[var(--text-tertiary)] capitalize mb-3">{vendor.category.replace('_', ' ')}</div>
              <div className="text-[13px] text-[var(--text-secondary)] mb-1 tabular-nums">
                ${vendor.monthlySpend.toLocaleString()}/mo
              </div>
              <div className={`text-[12px] mb-3 ${isRenewalSoon ? 'text-[var(--warning-fg)]' : 'text-[var(--text-tertiary)]'}`}>
                {daysUntilRenewal > 0 ? `Renews in ${daysUntilRenewal} days` : 'Renewal overdue'}
              </div>
              <div className="mb-3">
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-[var(--text-tertiary)]">Questionnaire</span>
                  <span className="text-[var(--text-secondary)]">{vendor.questionnaireCompletion}%</span>
                </div>
                <Progress value={vendor.questionnaireCompletion} size="sm" />
              </div>
              <div className="flex items-center gap-1.5">
                {owner && <Avatar name={owner.name} size="sm" />}
                <span className="text-[12px] text-[var(--text-tertiary)]">{owner?.name}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
