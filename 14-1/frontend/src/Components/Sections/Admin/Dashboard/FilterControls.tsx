import { ArrowUpDown } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { FilterState } from '@/Types/Admin';
import { DASHBOARD_CONFIG } from '@/Constants/adminDashboardData';

interface FilterControlsProps {
  filterState: FilterState;
  onFilterChange: (newFilter: Partial<FilterState>) => void;
  onSortOrderToggle: () => void;
}

export default function FilterControls({
  filterState,
  onFilterChange,
  onSortOrderToggle
}: FilterControlsProps) {
  return (
    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
      <div className="flex flex-col md:flex-row gap-4 md:justify-between items-start md:items-center">
        <div className="flex items-center gap-2">
          <span className="text-slate-300 text-sm font-medium">필터:</span>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <select
            value={filterState.filterSurvival}
            onChange={e => onFilterChange({ filterSurvival: e.target.value })}
            className="w-full sm:w-40 h-11 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-slate-500"
          >
            <option value="all" className="bg-slate-800 text-white">
              {DASHBOARD_CONFIG.filters.survival.all}
            </option>
            <option value="survived" className="bg-slate-800 text-green-400">
              {DASHBOARD_CONFIG.filters.survival.survived}
            </option>
            <option value="died" className="bg-slate-800 text-red-400">
              {DASHBOARD_CONFIG.filters.survival.died}
            </option>
          </select>

          <select
            value={filterState.sortBy}
            onChange={e => onFilterChange({ sortBy: e.target.value })}
            className="w-full sm:w-40 h-11 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-slate-500"
          >
            <option value="created_at" className="bg-slate-800 text-white">
              {DASHBOARD_CONFIG.filters.sortBy.created_at}
            </option>
            <option value="survival_probability" className="bg-slate-800 text-white">
              {DASHBOARD_CONFIG.filters.sortBy.survival_probability}
            </option>
            <option value="name" className="bg-slate-800 text-white">
              {DASHBOARD_CONFIG.filters.sortBy.name}
            </option>
            <option value="age" className="bg-slate-800 text-white">
              {DASHBOARD_CONFIG.filters.sortBy.age}
            </option>
          </select>

          <Button
            variant="outline"
            size="sm"
            onClick={onSortOrderToggle}
            className="w-full sm:w-auto h-11 px-4 border-amber-500/50 bg-amber-600 text-white hover:bg-amber-500 hover:border-amber-400 transition-all duration-200 shadow-lg hover:shadow-amber-500/25"
          >
            <ArrowUpDown className="w-4 h-4 mr-2" />
            {filterState.sortOrder === 'asc' 
              ? DASHBOARD_CONFIG.filters.sortOrder.asc 
              : DASHBOARD_CONFIG.filters.sortOrder.desc
            }
          </Button>
        </div>
      </div>
    </div>
  );
} 