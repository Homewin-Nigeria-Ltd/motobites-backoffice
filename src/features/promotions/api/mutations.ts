import {
  createCustomerGroupAction,
  updateCustomerGroupAction,
} from "../actions/customer-group.actions"
import {
  createGiftcardAction,
  updateGiftcardAction,
} from "../actions/giftcard.actions"
import {
  createOfferAction,
  deleteOfferAction,
  updateOfferAction,
} from "../actions/offer.actions"
import {
  createDeliveryFeeDiscountAction,
  updateDeliveryFeeDiscountAction,
  updateDeliveryFeeDiscountStatusAction,
} from "../actions/delivery-fee-discount.actions"
import {
  createSpecialGiftOfferAction,
  deleteSpecialGiftOfferAction,
  updateSpecialGiftOfferAction,
} from "../actions/special-gift-offer.actions"
import type {
  CustomerGroupInput,
  DeliveryFeeDiscountInput,
  OfferInput,
  SpecialGiftOfferInput,
  UpdateCustomerGroupInput,
  UpdateDeliveryFeeDiscountInput,
  UpdateDeliveryFeeDiscountStatusInput,
  UpdateOfferInput,
  UpdateSpecialGiftOfferInput,
} from "../types"

export const promotionMutations = {
  createOffer: {
    mutationFn: (input: OfferInput) => createOfferAction(input),
  },
  updateOffer: {
    mutationFn: ({ offerId, input }: UpdateOfferInput) =>
      updateOfferAction(offerId, input),
  },
  deleteOffer: {
    mutationFn: (offerId: string) => deleteOfferAction(offerId),
  },
  createGiftcard: {
    mutationFn: (formData: FormData) => createGiftcardAction(formData),
  },
  updateGiftcard: {
    mutationFn: ({ giftcardId, formData }: { giftcardId: string; formData: FormData }) =>
      updateGiftcardAction(giftcardId, formData),
  },
  createCustomerGroup: {
    mutationFn: (input: CustomerGroupInput) => createCustomerGroupAction(input),
  },
  updateCustomerGroup: {
    mutationFn: ({ groupId, input }: UpdateCustomerGroupInput) =>
      updateCustomerGroupAction(groupId, input),
  },
  createSpecialGiftOffer: {
    mutationFn: (input: SpecialGiftOfferInput) =>
      createSpecialGiftOfferAction(input),
  },
  updateSpecialGiftOffer: {
    mutationFn: ({ offerId, input }: UpdateSpecialGiftOfferInput) =>
      updateSpecialGiftOfferAction(offerId, input),
  },
  deleteSpecialGiftOffer: {
    mutationFn: (offerId: string) => deleteSpecialGiftOfferAction(offerId),
  },
  createDeliveryFeeDiscount: {
    mutationFn: (input: DeliveryFeeDiscountInput) =>
      createDeliveryFeeDiscountAction(input),
  },
  updateDeliveryFeeDiscount: {
    mutationFn: ({ discountId, input }: UpdateDeliveryFeeDiscountInput) =>
      updateDeliveryFeeDiscountAction(discountId, input),
  },
  updateDeliveryFeeDiscountStatus: {
    mutationFn: ({
      discountId,
      is_enabled,
    }: UpdateDeliveryFeeDiscountStatusInput) =>
      updateDeliveryFeeDiscountStatusAction(discountId, is_enabled),
  },
} as const
