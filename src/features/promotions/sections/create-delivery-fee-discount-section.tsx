"use client"

import Link from "next/link"

import { DeliveryFeeDiscountForm } from "@/features/promotions/components/delivery-fee-discounts"
import { PROMOTIONS_ROUTES } from "@/features/promotions/constants"
import { Button } from "@/components/ui/button"
import { Icons } from "@/components/ui/icons"

export function CreateDeliveryFeeDiscountSection() {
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
              Create Delivery Fee Discount
            </h1>
            <p className="text-sm text-muted-foreground">
              Add a delivery fee discount campaign for customers.
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6">
        <div className="rounded-2xl border border-border bg-background p-5 md:p-8">
          <DeliveryFeeDiscountForm mode="create" />
        </div>
      </div>
    </div>
  )
}
