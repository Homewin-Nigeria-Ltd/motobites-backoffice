const promotionsPath = "/admin/promotions-management"
const deliveryFeeDiscountsPath =
  "/admin/delivery-management/delivery-fee-discounts"

export const promotionServerEndpoints = {
  offers: `${promotionsPath}/offers`,
  offer: (id: string | number) =>
    `${promotionsPath}/offers/${encodeURIComponent(String(id))}`,
  giftCards: `${promotionsPath}/gift-cards`,
  giftCard: (id: string | number) =>
    `${promotionsPath}/gift-cards/${encodeURIComponent(String(id))}`,
  customerGroups: `${promotionsPath}/customer-groups`,
  customerGroup: (id: string | number) =>
    `${promotionsPath}/customer-groups/${encodeURIComponent(String(id))}`,
  specialGiftOffers: `${promotionsPath}/special-gift-offers`,
  specialGiftOffer: (id: string | number) =>
    `${promotionsPath}/special-gift-offers/${encodeURIComponent(String(id))}`,
  deliveryFeeDiscounts: deliveryFeeDiscountsPath,
  deliveryFeeDiscount: (id: string | number) =>
    `${deliveryFeeDiscountsPath}/${encodeURIComponent(String(id))}`,
  deliveryFeeDiscountStatus: (id: string | number) =>
    `${deliveryFeeDiscountsPath}/${encodeURIComponent(String(id))}/status`,
  deliveryFeeDiscountReport: (id: string | number) =>
    `${deliveryFeeDiscountsPath}/${encodeURIComponent(String(id))}/report`,
  deliveryFeeDiscountExport: (id: string | number) =>
    `${deliveryFeeDiscountsPath}/${encodeURIComponent(String(id))}/export`,
} as const

export const promotionEndpoints = {
  offers: `/api/proxy${promotionsPath}/offers`,
  offer: (id: string | number) =>
    `/api/proxy${promotionsPath}/offers/${encodeURIComponent(String(id))}`,
  giftCards: `/api/proxy${promotionsPath}/gift-cards`,
  giftCard: (id: string | number) =>
    `/api/proxy${promotionsPath}/gift-cards/${encodeURIComponent(String(id))}`,
  customerGroups: `/api/proxy${promotionsPath}/customer-groups`,
  customerGroup: (id: string | number) =>
    `/api/proxy${promotionsPath}/customer-groups/${encodeURIComponent(String(id))}`,
  specialGiftOffers: `/api/proxy${promotionsPath}/special-gift-offers`,
  specialGiftOffer: (id: string | number) =>
    `/api/proxy${promotionsPath}/special-gift-offers/${encodeURIComponent(String(id))}`,
  deliveryFeeDiscounts: `/api/proxy${deliveryFeeDiscountsPath}`,
  deliveryFeeDiscount: (id: string | number) =>
    `/api/proxy${deliveryFeeDiscountsPath}/${encodeURIComponent(String(id))}`,
  deliveryFeeDiscountStatus: (id: string | number) =>
    `/api/proxy${deliveryFeeDiscountsPath}/${encodeURIComponent(String(id))}/status`,
  deliveryFeeDiscountReport: (id: string | number) =>
    `/api/proxy${deliveryFeeDiscountsPath}/${encodeURIComponent(String(id))}/report`,
  deliveryFeeDiscountExport: (id: string | number) =>
    `/api/proxy${deliveryFeeDiscountsPath}/${encodeURIComponent(String(id))}/export`,
} as const
