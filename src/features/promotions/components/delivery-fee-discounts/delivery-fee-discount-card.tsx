"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "@/lib/toast"

import { PROMOTIONS_ROUTES } from "@/features/promotions/constants"
import { useUpdateDeliveryFeeDiscountStatus } from "@/features/promotions/hooks/use-promotion-mutations"
import type { DeliveryFeeDiscount } from "@/features/promotions/types"
import {
  formatDeliveryFeeDiscountDateRange,
  formatDeliveryFeeDiscountSummary,
} from "@/features/promotions/utils/delivery-fee-discount"
import { downloadDeliveryFeeDiscountCsv } from "@/features/promotions/utils/export-delivery-fee-discount-csv"
import { getPromotionStatusBadgeClassName } from "@/features/promotions/utils/offer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Icons } from "@/components/ui/icons"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

type DeliveryFeeDiscountCardProps = {
  campaign: DeliveryFeeDiscount
}

export function DeliveryFeeDiscountCard({
  campaign,
}: DeliveryFeeDiscountCardProps) {
  const router = useRouter()
  const { updateDeliveryFeeDiscountStatus, isPending } =
    useUpdateDeliveryFeeDiscountStatus()
  const [isExporting, startExport] = useTransition()
  const [exportError, setExportError] = useState<string | null>(null)

  const openDetail = () => {
    router.push(PROMOTIONS_ROUTES.detailDeliveryFeeDiscount(campaign.id))
  }

  const handleExport = () => {
    setExportError(null)
    startExport(async () => {
      try {
        await downloadDeliveryFeeDiscountCsv(campaign.id)
        toast.success("CSV export downloaded")
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Failed to export delivery fee discount CSV"
        setExportError(message)
        toast.error(message)
      }
    })
  }

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={openDetail}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          openDetail()
        }
      }}
      className="cursor-pointer gap-0 py-0 transition-shadow duration-200 hover:shadow-soft focus-visible:outline-none"
    >
      <div className="flex items-center gap-4 px-5 py-5">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary">
          <Icons.truck size={22} className="text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-base font-semibold text-foreground">
              {campaign.name}
            </h3>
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
          <p className="mt-1 text-xs font-medium text-primary">
            {formatDeliveryFeeDiscountSummary(campaign)}
          </p>
          {campaign.minimumOrderValue != null ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Min order ₦{campaign.minimumOrderValue.toLocaleString("en-NG")}
            </p>
          ) : null}
          <p className="mt-1 text-xs text-muted-foreground">
            {formatDeliveryFeeDiscountDateRange(
              campaign.startsAt,
              campaign.endsAt
            )}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Usage: {(campaign.usageCount ?? 0).toLocaleString("en-US")}
            {campaign.customersRedeemed != null
              ? ` · ${campaign.customersRedeemed.toLocaleString("en-US")} customers`
              : null}
          </p>
          {exportError ? (
            <p className="mt-1 text-xs text-destructive">{exportError}</p>
          ) : null}
        </div>
        <div
          className="flex shrink-0 flex-col items-end gap-2"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              {campaign.isEnabled ? "Enabled" : "Paused"}
            </span>
            <Switch
              checked={campaign.isEnabled}
              disabled={isPending}
              aria-label={
                campaign.isEnabled ? "Pause campaign" : "Enable campaign"
              }
              onCheckedChange={(checked) => {
                void updateDeliveryFeeDiscountStatus({
                  discountId: campaign.id,
                  is_enabled: checked,
                })
              }}
            />
          </div>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:text-foreground"
              disabled={isExporting}
              aria-label={`Export ${campaign.name}`}
              onClick={handleExport}
            >
              <Icons.download size={18} />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link
                href={PROMOTIONS_ROUTES.editDeliveryFeeDiscount(campaign.id)}
                aria-label={`Edit ${campaign.name}`}
              >
                <Icons.edit size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
