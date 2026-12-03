import type { OfferListParams } from "../types"

export const promotionKeys = {
  all: ["promotions"] as const,
  offers: (params: OfferListParams = {}) =>
    [...promotionKeys.all, "offers", params] as const,
  offer: (offerId: string) => [...promotionKeys.all, "offer", offerId] as const,
  giftCards: () => [...promotionKeys.all, "gift-cards"] as const,
  giftCard: (giftcardId: string) =>
    [...promotionKeys.all, "gift-card", giftcardId] as const,
  customerGroups: () => [...promotionKeys.all, "customer-groups"] as const,
  customerGroup: (groupId: string) =>
    [...promotionKeys.all, "customer-group", groupId] as const,
  specialGiftOffers: () =>
    [...promotionKeys.all, "special-gift-offers"] as const,
  specialGiftOffer: (offerId: string) =>
    [...promotionKeys.all, "special-gift-offer", offerId] as const,
  deliveryFeeDiscounts: () =>
    [...promotionKeys.all, "delivery-fee-discounts"] as const,
  deliveryFeeDiscount: (discountId: string) =>
    [...promotionKeys.all, "delivery-fee-discount", discountId] as const,
  deliveryFeeDiscountReport: (discountId: string) =>
    [...promotionKeys.all, "delivery-fee-discount-report", discountId] as const,
} as const
