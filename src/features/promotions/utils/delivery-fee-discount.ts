import type {
  ApiDeliveryFeeDiscount,
  DeliveryFeeDiscount,
  DeliveryFeeDiscountReport,
} from "@/features/promotions/types"

function toNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

function toDateLabel(value?: string | null) {
  if (!value) return ""
  return value.includes("T") ? value.slice(0, 10) : value
}

function toStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return []

  return value
    .map((item) => {
      if (typeof item === "string" || typeof item === "number") {
        return String(item).trim()
      }

      if (item && typeof item === "object") {
        const record = item as Record<string, unknown>
        const id = record.id ?? record.location_id ?? record.fulfillment_branch_id
        if (id == null) return ""
        return String(id).trim()
      }

      return ""
    })
    .filter(Boolean)
}

function toApplicableDays(value: unknown): string[] {
  return toStringList(value).map((day) => day.toLowerCase())
}

export function mapApiDeliveryFeeDiscountToDeliveryFeeDiscount(
  campaign: ApiDeliveryFeeDiscount
): DeliveryFeeDiscount {
  const isEnabled = Boolean(campaign.is_enabled)
  const statusLabel =
    campaign.status_label?.trim() ||
    campaign.status?.trim() ||
    (isEnabled ? "Active" : "Paused")
  const usageSummary = campaign.usage_summary

  return {
    id: String(campaign.id),
    name: campaign.name?.trim() || "Delivery fee discount",
    description: campaign.description?.trim() || "",
    discountType: campaign.discount_type?.trim() || "percentage",
    discountValue: toNumber(campaign.discount_value),
    maxDiscount: toNumber(campaign.max_discount),
    minimumOrderValue: toNumber(campaign.minimum_order_value),
    maximumDiscountPerOrder: toNumber(campaign.maximum_discount_per_order),
    startsAt: campaign.starts_at?.trim() || "",
    endsAt: campaign.ends_at?.trim() || "",
    applicableDays: toApplicableDays(campaign.applicable_days),
    locationIds: toStringList(campaign.locations),
    customerSegment: campaign.customer_segment?.trim() || "all",
    maxUsesPerCustomer: toNumber(campaign.max_uses_per_customer),
    usageLimit: toNumber(campaign.usage_limit),
    redemptionPolicy:
      campaign.redemption_policy?.trim() || "release_on_failure",
    status: statusLabel.toLowerCase(),
    statusLabel,
    isEnabled,
    usageCount:
      toNumber(campaign.usage_count) ??
      toNumber(campaign.total_uses) ??
      toNumber(usageSummary?.total_uses),
    customersRedeemed:
      toNumber(campaign.customers_redeemed) ??
      toNumber(usageSummary?.customers_redeemed),
    totalDiscountsGranted:
      toNumber(campaign.total_discounts_granted) ??
      toNumber(campaign.total_discount_granted) ??
      toNumber(usageSummary?.total_discounts_granted),
    ordersCount:
      toNumber(campaign.orders_count) ?? toNumber(usageSummary?.orders_count),
  }
}

export function mapApiDeliveryFeeDiscountReport(
  payload: unknown
): DeliveryFeeDiscountReport {
  const record =
    payload && typeof payload === "object"
      ? (payload as Record<string, unknown>)
      : {}
  const data =
    record.data && typeof record.data === "object"
      ? (record.data as Record<string, unknown>)
      : record

  return {
    customersRedeemed:
      toNumber(data.customers_redeemed) ??
      toNumber(data.total_customers) ??
      toNumber(data.unique_customers),
    totalDiscountsGranted:
      toNumber(data.total_discounts_granted) ??
      toNumber(data.total_discount_granted) ??
      toNumber(data.discounts_granted),
    ordersCount:
      toNumber(data.orders_count) ??
      toNumber(data.total_orders) ??
      toNumber(data.orders_generated),
    usageCount:
      toNumber(data.usage_count) ??
      toNumber(data.total_uses) ??
      toNumber(data.redemptions),
  }
}

export function formatDeliveryFeeDiscountSummary(campaign: DeliveryFeeDiscount) {
  if (campaign.discountType === "free_delivery") {
    return "Free delivery"
  }

  if (campaign.discountType === "percentage") {
    return `${campaign.discountValue ?? 0}% off delivery`
  }

  return `₦${Number(campaign.discountValue ?? 0).toLocaleString("en-NG")} off delivery`
}

export function formatDeliveryFeeDiscountDateRange(
  startsAt: string,
  endsAt: string
) {
  const start = toDateLabel(startsAt)
  const end = toDateLabel(endsAt)

  if (start && end) return `${start} → ${end}`
  if (start) return `From ${start}`
  if (end) return `Until ${end}`
  return "No dates set"
}

export function formatNairaAmount(value: number | null | undefined) {
  if (value == null) return "—"
  return `₦${value.toLocaleString("en-NG")}`
}
