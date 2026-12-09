"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import type { PaginationState } from "@tanstack/react-table"

import { customerColumns } from "@/features/customers/columns"
import { CustomerSummaryCards } from "@/features/customers/components/customer-summary-cards"
import { CustomerToolbar } from "@/features/customers/components/customer-toolbar"
import { useCustomerList, useCustomerOverview } from "@/features/customers"
import { useBranchFilter } from "@/context/branch-context"
import type {
  CustomerFundingCategory,
  CustomerTab,
} from "@/features/customers/types"
import { PROMOTIONS_ROUTES } from "@/features/promotions/constants"
import { DataTable } from "@/components/data-table"
import { Button } from "@/components/ui/button"

const DEFAULT_PAGE_SIZE = 8

export function CustomerManagementSection() {
  const router = useRouter()
  const { branchId } = useBranchFilter()
  const [tab, setTab] = useState<CustomerTab>("all")
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<CustomerFundingCategory>()
  const [amountInput, setAmountInput] = useState("")
  const [amount, setAmount] = useState<number>()
  const [oneSuccessfulOrder, setOneSuccessfulOrder] = useState(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: DEFAULT_PAGE_SIZE,
  })

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const trimmed = amountInput.trim()

      if (!trimmed) {
        setAmount(undefined)
        return
      }

      const nextAmount = Number(trimmed)
      setAmount(
        Number.isFinite(nextAmount) && nextAmount >= 0 ? nextAmount : undefined
      )
    }, 300)

    return () => window.clearTimeout(timer)
  }, [amountInput])

  const { data: overviewData, isPending: isOverviewPending } =
    useCustomerOverview(branchId)
  const { data, isPending, isFetching } = useCustomerList({
    tab,
    search,
    page: pagination.pageIndex + 1,
    per_page: pagination.pageSize,
    fulfillment_branch_id: branchId ?? undefined,
    category,
    amount,
    successful_orders: oneSuccessfulOrder ? 1 : undefined,
  })

  const handleTabChange = (value: CustomerTab) => {
    setTab(value)
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }

  const handleCategoryChange = (value: CustomerFundingCategory) => {
    setCategory(value)
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }

  const handleAmountChange = (value: string) => {
    setAmountInput(value)
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }

  const handleOneSuccessfulOrderChange = (value: boolean) => {
    setOneSuccessfulOrder(value)
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }

  const handlePageChange = (page: number) => {
    setPagination((current) => ({
      ...current,
      pageIndex: page - 1,
    }))
  }

  const items = data?.items ?? []
  const totalPages = data?.meta.last_page ?? 1
  const currentPage = data?.meta.current_page ?? pagination.pageIndex + 1
  const stats = overviewData?.stats ?? []

  return (
    <div className="flex flex-col gap-4 bg-muted p-4 md:gap-6 md:p-6">
      <div className="flex justify-end">
        <Button asChild className="h-10 px-4">
          <Link href={PROMOTIONS_ROUTES.list}>
            View Promotion and Discounts
          </Link>
        </Button>
      </div>

      <CustomerSummaryCards stats={stats} isLoading={isOverviewPending} />

      <DataTable
        columns={customerColumns}
        data={items}
        page={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        onRowClick={(customer) => router.push(`/customers/${customer.id}`)}
        isLoading={isPending || (isFetching && items.length === 0)}
        toolbar={
          <CustomerToolbar
            tab={tab}
            onTabChange={handleTabChange}
            search={search}
            onSearchChange={handleSearchChange}
            category={category}
            onCategoryChange={handleCategoryChange}
            amount={amountInput}
            onAmountChange={handleAmountChange}
            oneSuccessfulOrder={oneSuccessfulOrder}
            onOneSuccessfulOrderChange={handleOneSuccessfulOrderChange}
          />
        }
      />
    </div>
  )
}
