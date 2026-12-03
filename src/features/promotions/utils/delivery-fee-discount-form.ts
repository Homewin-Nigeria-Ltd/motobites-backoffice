import {
  deliveryFeeApplicableDayOptions,
  deliveryFeeCustomerSegmentOptions,
  deliveryFeeDiscountTypeOptions,
  deliveryFeeRedemptionPolicyOptions,
  type DeliveryFeeApplicableDay,
} from "@/features/promotions/constants"
import type { DeliveryFeeDiscountFormValues } from "@/features/promotions/schemas/delivery-fee-discount-form.schema"
import type { DeliveryFeeDiscount } from "@/features/promotions/types"

function toDateInput(value: string) {
  if (!value) return ""
  return value.includes("T") ? value.slice(0, 10) : value
}

function toOptionalNumber(value: number | null | undefined) {
  return value == null ? undefined : value
}

function pickOptionValue<T extends string>(
  value: string,
  options: readonly { value: T }[],
  fallback: T
): T {
  return options.some((option) => option.value === value)
    ? (value as T)
    : fallback
}

function toApplicableDays(
  days: string[]
): DeliveryFeeApplicableDay[] {
  const allowed = new Set(
    deliveryFeeApplicableDayOptions.map((option) => option.value)
  )

  return days.filter((day): day is DeliveryFeeApplicableDay =>
    allowed.has(day as DeliveryFeeApplicableDay)
  )
}

export function mapDeliveryFeeDiscountToFormValues(
  campaign: DeliveryFeeDiscount
): DeliveryFeeDiscountFormValues {
  return {
    name: campaign.name,
    description: campaign.description,
    discountType: pickOptionValue(
      campaign.discountType,
      deliveryFeeDiscountTypeOptions,
      "percentage"
    ),
    discountValue: toOptionalNumber(campaign.discountValue),
    maxDiscount: toOptionalNumber(campaign.maxDiscount),
    minimumOrderValue: toOptionalNumber(campaign.minimumOrderValue),
    maximumDiscountPerOrder: toOptionalNumber(campaign.maximumDiscountPerOrder),
    startsAt: toDateInput(campaign.startsAt),
    endsAt: toDateInput(campaign.endsAt),
    applicableDays: toApplicableDays(campaign.applicableDays),
    locationIds: campaign.locationIds,
    customerSegment: pickOptionValue(
      campaign.customerSegment,
      deliveryFeeCustomerSegmentOptions,
      "all"
    ),
    maxUsesPerCustomer: toOptionalNumber(campaign.maxUsesPerCustomer) ?? 1,
    usageLimit: toOptionalNumber(campaign.usageLimit),
    redemptionPolicy: pickOptionValue(
      campaign.redemptionPolicy,
      deliveryFeeRedemptionPolicyOptions,
      "release_on_failure"
    ),
  }
}
