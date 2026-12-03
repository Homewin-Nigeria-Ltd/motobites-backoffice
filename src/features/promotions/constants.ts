export const PROMOTIONS_ROUTES = {
  list: "/promotions",
  create: "/promotions/offers/new",
  detail: (offerId: string | number) =>
    `/promotions/offers/${encodeURIComponent(String(offerId))}`,
  edit: (offerId: string | number) =>
    `/promotions/offers/${encodeURIComponent(String(offerId))}/edit`,
  createGiftcard: "/promotions/giftcards/new",
  editGiftcard: (giftcardId: string | number) =>
    `/promotions/giftcards/${encodeURIComponent(String(giftcardId))}/edit`,
  createSpecialGiftOffer: "/promotions/special-offers/new",
  editSpecialGiftOffer: (offerId: string | number) =>
    `/promotions/special-offers/${encodeURIComponent(String(offerId))}/edit`,
  createDeliveryFeeDiscount: "/promotions/delivery-fee-discounts/new",
  detailDeliveryFeeDiscount: (discountId: string | number) =>
    `/promotions/delivery-fee-discounts/${encodeURIComponent(String(discountId))}`,
  editDeliveryFeeDiscount: (discountId: string | number) =>
    `/promotions/delivery-fee-discounts/${encodeURIComponent(String(discountId))}/edit`,
} as const

export const deliveryFeeDiscountTypeOptions = [
  { value: "percentage", label: "Percentage" },
  { value: "fixed", label: "Fixed amount" },
  { value: "free_delivery", label: "Free delivery" },
] as const

export type DeliveryFeeDiscountType =
  (typeof deliveryFeeDiscountTypeOptions)[number]["value"]

export const deliveryFeeCustomerSegmentOptions = [
  { value: "all", label: "All customers" },
  { value: "new", label: "New customers" },
  { value: "existing", label: "Existing customers" },
] as const

export type DeliveryFeeCustomerSegment =
  (typeof deliveryFeeCustomerSegmentOptions)[number]["value"]

export const deliveryFeeRedemptionPolicyOptions = [
  { value: "release_on_failure", label: "Release on failure (default)" },
  { value: "consume_on_order", label: "Consume on order" },
] as const

export type DeliveryFeeRedemptionPolicy =
  (typeof deliveryFeeRedemptionPolicyOptions)[number]["value"]

export const deliveryFeeApplicableDayOptions = [
  { value: "monday", label: "Monday" },
  { value: "tuesday", label: "Tuesday" },
  { value: "wednesday", label: "Wednesday" },
  { value: "thursday", label: "Thursday" },
  { value: "friday", label: "Friday" },
  { value: "saturday", label: "Saturday" },
  { value: "sunday", label: "Sunday" },
] as const

export type DeliveryFeeApplicableDay =
  (typeof deliveryFeeApplicableDayOptions)[number]["value"]

export const deliveryFeeWeekdayValues = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
] as const satisfies readonly DeliveryFeeApplicableDay[]

export const deliveryFeeWeekendValues = [
  "saturday",
  "sunday",
] as const satisfies readonly DeliveryFeeApplicableDay[]

export const giftcardCategoryOptions = [
  { value: "birthday", label: "Birthday" },
  { value: "friendship", label: "Friendship" },
  { value: "love", label: "Love" },
] as const

export type GiftcardCategory =
  (typeof giftcardCategoryOptions)[number]["value"]

export const offerRestrictionOptions = [
  { value: "all_kitchen", label: "All Kitchen" },
  { value: "specific_kitchen", label: "Specific Kitchen" },
] as const

export type OfferRestriction =
  (typeof offerRestrictionOptions)[number]["value"]

export const offerDiscountModeOptions = [
  { value: "percentage", label: "Percentage" },
  { value: "flat", label: "Flat rate" },
] as const

export type OfferDiscountMode =
  (typeof offerDiscountModeOptions)[number]["value"]

export function isFlatDiscountType(discountType?: string | null) {
  return (
    discountType === "flat_amount" ||
    discountType === "flat" ||
    discountType === "fixed"
  )
}

export function formatFlatOfferDetails(amount: number) {
  return `₦${amount.toLocaleString()} off`
}

export const offerDetailOptions = [
  {
    value: "percentage:10",
    label: "10% off",
    detailsLabel: "10% of",
    discountType: "percentage",
    discountValue: 10,
  },
  {
    value: "percentage:15",
    label: "15% off",
    detailsLabel: "15% of",
    discountType: "percentage",
    discountValue: 15,
  },
  {
    value: "percentage:20",
    label: "20% off",
    detailsLabel: "20% of",
    discountType: "percentage",
    discountValue: 20,
  },
  {
    value: "percentage:25",
    label: "25% off",
    detailsLabel: "25% of",
    discountType: "percentage",
    discountValue: 25,
  },
  {
    value: "percentage:30",
    label: "30% off",
    detailsLabel: "30% of",
    discountType: "percentage",
    discountValue: 30,
  },
  {
    value: "percentage:100",
    label: "100% off",
    detailsLabel: "100% of",
    discountType: "percentage",
    discountValue: 100,
  },
] as const

export type OfferDetailValue = (typeof offerDetailOptions)[number]["value"]

export function getOfferDetailOption(value: string) {
  return offerDetailOptions.find((option) => option.value === value)
}

export function getOfferDetailOptionByDiscount(
  discountType: string,
  discountValue: number
) {
  return offerDetailOptions.find(
    (option) =>
      option.discountType === discountType &&
      option.discountValue === discountValue
  )
}

export const offerUsageLimitOptions = [
  {
    value: "once_per_customer",
    label: "Once per customer",
  },
  {
    value: "multiple",
    label: "Multiple times per customer",
  },
] as const

export type OfferUsageLimit =
  (typeof offerUsageLimitOptions)[number]["value"]

export const offerEligibleUsersOptions = [
  { value: "all", label: "All customers" },
  { value: "new_customers", label: "New customers only" },
  { value: "selected_customers", label: "Selected customers" },
  { value: "customer_groups", label: "Specific customer groups" },
  { value: "staff", label: "Staff only" },
] as const

export type OfferEligibleUsers =
  (typeof offerEligibleUsersOptions)[number]["value"]

export const offerStatusOptions = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "paused", label: "Paused" },
] as const

export type OfferFormStatus = (typeof offerStatusOptions)[number]["value"]
