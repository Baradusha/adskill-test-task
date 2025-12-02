import { useState, useMemo } from "react";
import { Table } from "@shared/ui/Table";
import { formatCurrency } from "@shared/lib/utils";
import { Checkbox } from "@shared/ui/Checkbox";
import { PlatformBadge } from "@shared/ui/PlatformBadge";
import { SortButton } from "@shared/ui/SortButton";
import type { PlatformStats } from "@entities/platform/types";
import "./PlatformStatsTable.css";

interface PlatformStatsTableProps {
  platforms: PlatformStats[];
}

type SortField = "balance" | "accounts" | "avgCpc" | "avgCpa";
type SortDirection = "asc" | "desc" | null;

export const PlatformStatsTable = ({ platforms }: PlatformStatsTableProps) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<string>>(
    new Set()
  );
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  const handlePlatformToggle = (platformId?: string) => {
    if (!platformId) return;
    setSelectedPlatforms((prev) => {
      const next = new Set(prev);
      if (next.has(platformId)) {
        next.delete(platformId);
      } else {
        next.add(platformId);
      }
      return next;
    });
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field as SortField);
      setSortDirection("asc");
    }
  };

  const sortedPlatforms = useMemo(() => {
    if (!sortField || !sortDirection) {
      return platforms;
    }

    return [...platforms].sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      let comparison = 0;
      if (typeof aValue === "number" && typeof bValue === "number") {
        comparison = aValue - bValue;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [platforms, sortField, sortDirection]);

  return (
    <div className="platform-stats-table">
      <h3 className="platform-stats-table__title">Рекламные площадки</h3>
      <Table>
        <thead>
          <tr>
            <th>Площадки</th>
            <SortButton
              field="balance"
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
            >
              Баланс
            </SortButton>
            <SortButton
              field="accounts"
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
            >
              Аккаунтов
            </SortButton>
            <SortButton
              field="avgCpc"
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
            >
              AVG CPC
            </SortButton>
            <SortButton
              field="avgCpa"
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
            >
              AVG CPA
            </SortButton>
          </tr>
        </thead>
        <tbody>
          {sortedPlatforms.map((platform) => (
            <tr key={platform.id}>
              <td>
                <div className="platform-stats-table__platform">
                  <Checkbox
                    id={platform.id}
                    checked={selectedPlatforms.has(platform.id)}
                    onToggle={handlePlatformToggle}
                  />
                  <PlatformBadge platformId={platform.id} />
                </div>
              </td>
              <td>{formatCurrency(platform.balance)}</td>
              <td>{platform.accounts}</td>
              <td>{formatCurrency(platform.avgCpc)}</td>
              <td>{formatCurrency(platform.avgCpa)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};
