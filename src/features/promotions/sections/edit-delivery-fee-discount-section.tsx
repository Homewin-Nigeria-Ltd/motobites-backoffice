"use client"

import Link from "next/link"
import { useQuery } from "@tanstack/react-query"

import { promotionQueries } from "@/features/promotions/api/queries"
import { DeliveryFeeDiscountForm } from "@/features/promotions/components/delivery-fee-discounts"
import { PROMOTIONS_ROUTES } from "@/features/promotions/constants"
import { mapDeliveryFeeDiscountToFormValues } from "@/features/promotions/utils/delivery-fee-discount-form"
import { AppLoader } from "@/components/ui/app-loader"
import { Button } from "@/components/ui/button"
import { Icons } from "@/components/ui/icons"

type EditDeliveryFeeDiscountSectionProps = {
  discountId: string
}

export function EditDeliveryFeeDiscountSection({
  discountId,
}: EditDeliveryFeeDiscountSectionProps) {
  const { data: campaign, isPending, isError, error } = useQuery(
    promotionQueries.deliveryFeeDiscount(discountId)
  )

  return (
    <div className="flex flex-1 flex-col bg-muted">
      <div className="sticky top-0 z-10 border-b border-border/50 bg-muted px-4 py-4 md:px-6">
        <div className="flex items-start gap-3">
          <Button
            variant="ghost"
            size="icon-sm"
            className="mt-0.5 shrink-0"
            asChild
          >
            <Link href={PROMOTIONS_ROUTES.list} aria-label="Back to promotions">
              <Icons.chevronLeft size={20} />
            </Link>
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              Edit Delivery Fee Discount
            </h1>
            <p className="text-sm text-muted-foreground">
              Update campaign details and save your changes.
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6">
        <div className="rounded-2xl border border-border bg-background p-5 md:p-8">
          {isPending ? (
            <AppLoader className="min-h-48" />
          ) : isError || !campaign ? (
            <p className="text-sm text-destructive">
              {error instanceof Error
                ? error.message
                : "Failed to load delivery fee discount details."}
            </p>
          ) : (
            <DeliveryFeeDiscountForm
              key={campaign.id}
              mode="edit"
              discountId={campaign.id}
              defaultValues={mapDeliveryFeeDiscountToFormValues(campaign)}
            />
          )}
        </div>
      </div>
    </div>
  )
}
