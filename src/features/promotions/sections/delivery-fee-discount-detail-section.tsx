"use client"

import { useTransition } from "react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { toast } from "@/lib/toast"

import { promotionQueries } from "@/features/promotions/api/queries"
import {
  deliveryFeeCustomerSegmentOptions,
  deliveryFeeRedemptionPolicyOptions,
  PROMOTIONS_ROUTES,
} from "@/features/promotions/constants"
import { useUpdateDeliveryFeeDiscountStatus } from "@/features/promotions/hooks/use-promotion-mutations"
import {
  formatDeliveryFeeDiscountDateRange,
  formatDeliveryFeeDiscountSummary,
  formatNairaAmount,
} from "@/features/promotions/utils/delivery-fee-discount"
import { downloadDeliveryFeeDiscountCsv } from "@/features/promotions/utils/export-delivery-fee-discount-csv"
import { getPromotionStatusBadgeClassName } from "@/features/promotions/utils/offer"
import { AppLoader } from "@/components/ui/app-loader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Icons } from "@/components/ui/icons"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

type DeliveryFeeDiscountDetailSectionProps = {
  discountId: string
}

export function DeliveryFeeDiscountDetailSection({
  discountId,
}: DeliveryFeeDiscountDetailSectionProps) {
  const {
    data: campaign,
    isPending,
    isError,
    error,
  } = useQuery(promotionQueries.deliveryFeeDiscount(discountId))
  const {
    data: report,
    isPending: isReportPending,
  } = useQuery(promotionQueries.deliveryFeeDiscountReport(discountId))
  const { updateDeliveryFeeDiscountStatus, isPending: isUpdatingStatus } =
    useUpdateDeliveryFeeDiscountStatus()
  const [isExporting, startExport] = useTransition()

  if (isPending) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center bg-muted p-6">
        <AppLoader className="min-h-48" />
      </div>
    )
  }

  if (isError || !campaign) {
    return (
      <div className="flex flex-col bg-muted p-4 md:p-6">
        <Button variant="ghost" size="icon-sm" className="mb-4 w-fit" asChild>
          <Link href={PROMOTIONS_ROUTES.list} aria-label="Back to promotions">
            <Icons.chevronLeft size={20} />
          </Link>
        </Button>
        <p className="text-sm text-destructive">
          {error instanceof Error
            ? error.message
            : "Failed to load delivery fee discount."}
        </p>
      </div>
    )
  }

  const customersRedeemed =
    report?.customersRedeemed ?? campaign.customersRedeemed ?? 0
  const ordersCount = report?.ordersCount ?? campaign.ordersCount ?? 0
  const totalDiscountsGranted =
    report?.totalDiscountsGranted ?? campaign.totalDiscountsGranted
  const usageCount = report?.usageCount ?? campaign.usageCount ?? 0

  const handleExport = () => {
    startExport(async () => {
      try {
        await downloadDeliveryFeeDiscountCsv(campaign.id)
        toast.success("CSV export downloaded")
      } catch (exportError) {
        toast.error(
          exportError instanceof Error
            ? exportError.message
            : "Failed to export delivery fee discount CSV"
        )
      }
    })
  }

  return (
    <div className="flex flex-1 flex-col gap-6 bg-muted p-4 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <Button variant="ghost" size="icon-sm" className="mt-0.5 shrink-0" asChild>
            <Link href={PROMOTIONS_ROUTES.list} aria-label="Back to promotions">
              <Icons.chevronLeft size={20} />
            </Link>
          </Button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                {campaign.name}
              </h1>
              <Badge
                variant="secondary"
                className={cn(
                  "rounded-full border-0 px-2.5 py-1 text-xs font-medium",
                  getPromotionStatusBadgeClassName(campaign.status)
                )}
              >
                {campaign.statusLabel}
              </Badge>
            </div>
            <p className="mt-1 text-sm font-medium text-primary">
              {formatDeliveryFeeDiscountSummary(campaign)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {campaign.description || "No description"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {formatDeliveryFeeDiscountDateRange(
                campaign.startsAt,
                campaign.endsAt
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
            <span className="text-xs text-muted-foreground">
              {campaign.isEnabled ? "Enabled" : "Paused"}
            </span>
            <Switch
              checked={campaign.isEnabled}
              disabled={isUpdatingStatus}
              onCheckedChange={(checked) => {
                void updateDeliveryFeeDiscountStatus({
                  discountId: campaign.id,
                  is_enabled: checked,
                })
              }}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            disabled={isExporting}
            onClick={handleExport}
          >
            <Icons.download size={16} className="mr-2" />
            {isExporting ? "Exporting..." : "Export CSV"}
          </Button>
          <Button asChild>
            <Link href={PROMOTIONS_ROUTES.editDeliveryFeeDiscount(campaign.id)}>
              Edit campaign
            </Link>
          </Button>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Customers redeemed",
            value: customersRedeemed.toLocaleString("en-US"),
          },
          {
            label: "Orders generated",
            value: ordersCount.toLocaleString("en-US"),
          },
          {
            label: "Total discounts granted",
            value: formatNairaAmount(totalDiscountsGranted),
          },
          {
            label: "Total uses",
            value: usageCount.toLocaleString("en-US"),
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-background p-5"
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              {isReportPending && report == null ? "…" : stat.value}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-border bg-background p-5 md:p-8">
        <h2 className="text-base font-semibold text-foreground">
          Campaign configuration
        </h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Customer segment</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {deliveryFeeCustomerSegmentOptions.find(
                (option) => option.value === campaign.customerSegment
              )?.label ?? campaign.customerSegment}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Redemption policy</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {deliveryFeeRedemptionPolicyOptions.find(
                (option) => option.value === campaign.redemptionPolicy
              )?.label ?? campaign.redemptionPolicy}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Applicable days</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {campaign.applicableDays.length > 0
                ? campaign.applicableDays.join(", ")
                : "All days"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Locations</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {campaign.locationIds.length > 0
                ? `${campaign.locationIds.length} selected`
                : "All locations"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Max uses per customer</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {campaign.maxUsesPerCustomer ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Usage limit</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {campaign.usageLimit ?? "—"}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
