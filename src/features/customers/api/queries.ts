import { keepPreviousData, queryOptions } from "@tanstack/react-query"

import { api } from "@/lib/api/client"
import type {
  ApiCustomerListResponse,
  ApiCustomerOverviewResponse,
  ApiCustomerResponse,
  ApiReferralListResponse,
  CustomerDetail,
  CustomerListParams,
  CustomerListResponse,
  CustomerSummaryResponse,
  ReferralListParams,
  ReferralListResponse,
} from "../types"
import {
  mapApiCustomerToCustomer,
  mapApiOverviewToSummaryStats,
} from "../utils/customer"
import { mapApiCustomerDetailToCustomerDetail } from "../utils/customer-detail"
import { mapApiReferralListResponse } from "../utils/referral"
import { customerEndpoints } from "./endpoints"
import { customerKeys } from "./keys"

async function fetchCustomerList(
  params: CustomerListParams
): Promise<CustomerListResponse> {
  const isStaffTab = params.tab === "staff"
  const query: Record<string, string | number> = {
    page: params.page,
    per_page: params.per_page ?? 8,
  }

  if (!isStaffTab) {
    query.tab = params.tab ?? "all"
  }

  if (params.search?.trim()) {
    query.search = params.search.trim()
  }

  if (params.fulfillment_branch_id !== undefined && params.fulfillment_branch_id !== null) {
    query.fulfillment_branch_id = params.fulfillment_branch_id
  }

  if (params.category) {
    query.category = params.category
  }

  if (params.amount !== undefined) {
    query.amount = params.amount
  }

  if (params.successful_orders === 1) {
    query.successful_orders = 1
  }

  const response = await api.get<ApiCustomerListResponse>(
    isStaffTab ? customerEndpoints.staff : customerEndpoints.list,
    query
  )

  return {
    items: (response.data ?? []).map(mapApiCustomerToCustomer),
    meta: response.meta,
  }
}

async function fetchCustomerOverview(branchId?: number | null): Promise<CustomerSummaryResponse> {
  const query: Record<string, string | number> = {}
  if (branchId !== undefined && branchId !== null) {
    query.fulfillment_branch_id = branchId
  }

  const response = await api.get<ApiCustomerOverviewResponse>(
    customerEndpoints.overview,
    query
  )

  return {
    stats: mapApiOverviewToSummaryStats(response.data),
  }
}

async function fetchReferralList(
  params: ReferralListParams
): Promise<ReferralListResponse> {
  const query: Record<string, string | number> = {
    page: params.page,
    per_page: params.per_page ?? 8,
  }

  if (params.from?.trim()) {
    query.from = params.from.trim()
  }

  if (params.to?.trim()) {
    query.to = params.to.trim()
  }

  if (params.category) {
    query.category = params.category
  }

  const response = await api.get<ApiReferralListResponse>(
    customerEndpoints.referrals,
    query
  )

  return mapApiReferralListResponse(response)
}

async function fetchCustomerDetail(
  id: string,
  amount?: number
): Promise<CustomerDetail> {
  const query: Record<string, string | number> = {}

  if (amount !== undefined) {
    query.amount = amount
  }

  const response = await api.get<ApiCustomerResponse>(
    customerEndpoints.detail(id),
    query
  )

  return mapApiCustomerDetailToCustomerDetail(response.data, response.meta)
}

export const customerQueries = {
  list: (params: CustomerListParams) =>
    queryOptions({
      queryKey: customerKeys.list(params),
      queryFn: () => fetchCustomerList(params),
    }),

  overview: (branchId?: number | null) =>
    queryOptions({
      queryKey: customerKeys.overview(branchId),
      queryFn: () => fetchCustomerOverview(branchId),
    }),

  referrals: (params: ReferralListParams) =>
    queryOptions({
      queryKey: customerKeys.referrals(params),
      queryFn: () => fetchReferralList(params),
    }),

  detail: (id: string, amount?: number) =>
    queryOptions({
      queryKey: customerKeys.detail(id, amount),
      queryFn: () => fetchCustomerDetail(id, amount),
      enabled: Boolean(id.trim()),
      placeholderData: keepPreviousData,
    }),
}
