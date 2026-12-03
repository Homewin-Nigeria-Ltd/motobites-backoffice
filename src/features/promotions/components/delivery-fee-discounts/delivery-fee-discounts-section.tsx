"use client"

import { CreateDeliveryFeeDiscountCard } from "./create-delivery-fee-discount-card"
import { DeliveryFeeDiscountCard } from "./delivery-fee-discount-card"
import { useDeliveryFeeDiscounts } from "@/features/promotions/hooks/use-promotion-queries"
import { AppLoader } from "@/components/ui/app-loader"

export function DeliveryFeeDiscountsSection() {
  const {
    data: campaigns = [],
    isPending,
    isError,
    error,
    isFetching,
  } = useDeliveryFeeDiscounts()

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Delivery fee discounts
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage delivery fee discount campaigns for customers.
        </p>
      </div>

      <div
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        aria-busy={isFetching}
      >
        {isPending && campaigns.length === 0 ? (
          <AppLoader className="min-h-42 sm:col-span-2 xl:col-span-2" />
        ) : isError ? (
          <div className="rounded-2xl border border-border bg-background p-6 text-sm text-destructive sm:col-span-2 xl:col-span-2">
            {error instanceof Error
              ? error.message
              : "Failed to load delivery fee discounts."}
          </div>
        ) : (
          campaigns.map((campaign) => (
            <DeliveryFeeDiscountCard key={campaign.id} campaign={campaign} />
          ))
        )}
        <CreateDeliveryFeeDiscountCard />
      </div>
    </section>
  )
}
