'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/config/query-config';
import {
  loadDashboardFromStorage,
  saveDashboardToStorage,
  listDashboardsFromStorage,
  deleteDashboardFromStorage,
  createDashboardInStorage,
  duplicateDashboardInStorage,
} from '@/modules/dashboard-builder/persistence/dashboard-storage';
import { DEFAULT_DASHBOARD_LAYOUT } from '@/mocks/data/dashboards';
import { sleep } from '@/shared/lib/utils';

async function fetchDashboard(id) {
  await sleep(30);
  return loadDashboardFromStorage(id) || { ...DEFAULT_DASHBOARD_LAYOUT, id };
}

async function fetchDashboardList() {
  await sleep(30);
  return listDashboardsFromStorage();
}

export function useDashboardList() {
  return useQuery({
    queryKey: QUERY_KEYS.dashboards,
    queryFn: fetchDashboardList,
  });
}

export function useDashboard(id, options = {}) {
  return useQuery({
    queryKey: QUERY_KEYS.dashboard(id),
    queryFn: () => fetchDashboard(id),
    enabled: Boolean(id) && (options.enabled ?? true),
  });
}

export function useSaveDashboard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (dashboard) => {
      await sleep(30);
      return saveDashboardToStorage(dashboard);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.dashboard(data.id), data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboards });
    },
  });
}

export function useCreateDashboard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name) => {
      await sleep(30);
      return createDashboardInStorage(name);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.dashboard(data.id), data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboards });
    },
  });
}

export function useDeleteDashboard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      await sleep(30);
      deleteDashboardFromStorage(id);
      return id;
    },
    onSuccess: (id) => {
      queryClient.removeQueries({ queryKey: QUERY_KEYS.dashboard(id) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboards });
    },
  });
}

export function useDuplicateDashboard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ sourceId, name }) => {
      await sleep(30);
      return duplicateDashboardInStorage(sourceId, name);
    },
    onSuccess: (data) => {
      if (!data) return;
      queryClient.setQueryData(QUERY_KEYS.dashboard(data.id), data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboards });
    },
  });
}
