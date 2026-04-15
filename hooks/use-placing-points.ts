import { useQuery } from '@tanstack/react-query';
import { usePlcStore } from '@/store/plc-store';

export function usePlacingPoints() {
const plc_store = usePlcStore();

const outer_points_query = useQuery({
queryKey: ['placing-points', 'outer'],
queryFn: () => ([
	{ id: 'SOL1', state: plc_store.sol1 ? 'on' : 'off' },
	{ id: 'SOL2', state: plc_store.sol2 ? 'on' : 'off' },
	{ id: 'SOL3', state: plc_store.sol3 ? 'on' : 'off' },
	{ id: 'SOL4', state: plc_store.sol4 ? 'on' : 'off' },
	{ id: 'SOL5', state: plc_store.sol5 ? 'on' : 'off' },
]),
refetchInterval: 500,
staleTime: 100,
});

const inner_points_query = useQuery({
queryKey: ['placing-points', 'inner'],
queryFn: () => ([
	{ id: 'V1', state: plc_store.v1 ? 'on' : 'off' },
	{ id: 'V3', state: plc_store.v3 ? 'on' : 'off' },
	{ id: 'N1', state: plc_store.n1 ? 'on' : 'off' },
	{ id: 'N2', state: plc_store.n2 ? 'on' : 'off' },
]),
refetchInterval: 500,
staleTime: 100,
});

return {
outer_points: outer_points_query.data || [],
inner_points: inner_points_query.data || [],
is_loading: outer_points_query.isLoading || inner_points_query.isLoading,
};
}