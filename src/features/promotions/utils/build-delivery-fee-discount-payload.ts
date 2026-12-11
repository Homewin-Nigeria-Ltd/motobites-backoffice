import type { DeliveryFeeDiscountFormValues } from "@/features/promotions/schemas/delivery-fee-discount-form.schema"
import type { DeliveryFeeDiscountInput } from "@/features/promotions/types"

function toStartIso(date: string) {
  if (date.includes("T")) return date
  return `${date}T00:00:00+01:00`
}

function toEndIso(date: string) {
  if (date.includes("T")) return date
  return `${date}T23:59:59+01:00`
}

function toOptionalLimit(value: number | null | undefined) {
  if (value == null || value <= 0) return null
  return value
}

export function buildDeliveryFeeDiscountInput(
  values: DeliveryFeeDiscountFormValues
): DeliveryFeeDiscountInput {
  const payload: DeliveryFeeDiscountInput = {
    name: values.name.trim(),
    description: values.description.trim(),
    discount_type: values.discountType,
    max_discount: values.maxDiscount ?? null,
    minimum_order_value: values.minimumOrderValue ?? null,
    maximum_discount_per_order: values.maximumDiscountPerOrder ?? null,
    starts_at: toStartIso(values.startsAt),
    ends_at: toEndIso(values.endsAt),
    applicable_days: values.applicableDays ?? [],
    locations: values.locationIds ?? [],
    customer_segment: values.customerSegment,
    max_uses_per_customer: toOptionalLimit(values.maxUsesPerCustomer),
    usage_limit: toOptionalLimit(values.usageLimit),
    redemption_policy: values.redemptionPolicy,
  }

  if (values.discountType !== "free_delivery" && values.discountValue != null) {
    payload.discount_value = values.discountValue
  }

  return payload
}
