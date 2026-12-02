import { queryOptions } from "@tanstack/react-query"

import { api } from "@/lib/api/client"
import type {
  ApiCustomerGroup,
  ApiCustomerGroupResponse,
  ApiCustomerGroupsResponse,
  ApiDeliveryFeeDiscount,
  ApiDeliveryFeeDiscountReportResponse,
  ApiDeliveryFeeDiscountResponse,
  ApiDeliveryFeeDiscountsResponse,
  ApiGiftcard,
  ApiGiftcardsResponse,
  ApiOffer,
  ApiOfferDetailData,
  ApiOfferDetailResponse,
  ApiOffersResponse,
  ApiSpecialGiftOffer,
  ApiSpecialGiftOfferResponse,
  ApiSpecialGiftOffersResponse,
  CustomerGroup,
  DeliveryFeeDiscount,
  DeliveryFeeDiscountReport,
  Giftcard,
  Offer,
  OfferDetail,
  OfferListParams,
  SpecialGiftOffer,
} from "../types"
import { mapApiCustomerGroupToCustomerGroup } from "../utils/customer-group"
import {
  mapApiDeliveryFeeDiscountReport,
  mapApiDeliveryFeeDiscountToDeliveryFeeDiscount,
} from "../utils/delivery-fee-discount"
import { mapApiGiftcardToGiftcard } from "../utils/giftcard"
import { mapApiOfferToOffer } from "../utils/offer"
import { mapApiOfferDetailData } from "../utils/offer-detail"
import { mapApiSpecialGiftOfferToSpecialGiftOffer } from "../utils/special-gift-offer"
import { promotionEndpoints } from "./endpoints"
import { promotionKeys } from "./keys"

async function fetchOffers(params: OfferListParams = {}): Promise<Offer[]> {
  const query: Record<string, string> = {
    tab: params.tab ?? "all",
  }

  if (params.fulfillment_branch_id !== undefined && params.fulfillment_branch_id !== null) {
    query.fulfillment_branch_id = String(params.fulfillment_branch_id)
  }

  const response = await api.get<ApiOffersResponse>(
    promotionEndpoints.offers,
    query
  )

  return response.data.map(mapApiOfferToOffer)
}

async function fetchOfferDetailData(offerId: string): Promise<ApiOfferDetailData> {
  const response = await api.get<ApiOfferDetailResponse>(
    promotionEndpoints.offer(offerId)
  )

  return response.data
}

async function fetchApiOffer(offerId: string): Promise<ApiOffer> {
  const data = await fetchOfferDetailData(offerId)
  return data.offer
}

async function fetchOfferDetail(offerId: string): Promise<OfferDetail> {
  const data = await fetchOfferDetailData(offerId)
  return mapApiOfferDetailData(data)
}

async function fetchGiftcards(): Promise<Giftcard[]> {
  const response = await api.get<ApiGiftcardsResponse>(
    promotionEndpoints.giftCards
  )

  return response.data.map(mapApiGiftcardToGiftcard)
}

async function fetchApiGiftcard(giftcardId: string): Promise<ApiGiftcard> {
  const response = await api.get<ApiGiftcardsResponse>(
    promotionEndpoints.giftCards
  )

  const giftcard = response.data.find(
    (item) => String(item.id) === giftcardId
  )

  if (!giftcard) {
    throw new Error("Gift card not found")
  }

  return giftcard
}

async function fetchCustomerGroups(): Promise<CustomerGroup[]> {
  const response = await api.get<
    ApiCustomerGroupsResponse | ApiCustomerGroupsResponse["data"]
  >(promotionEndpoints.customerGroups)

  const groups = Array.isArray(response)
    ? response
    : Array.isArray(response?.data)
      ? response.data
      : []

  return groups.map(mapApiCustomerGroupToCustomerGroup)
}

async function fetchCustomerGroup(groupId: string): Promise<CustomerGroup> {
  const response = await api.get<
    ApiCustomerGroupResponse | ApiCustomerGroup | { data: ApiCustomerGroup }
  >(promotionEndpoints.customerGroup(groupId))

  const group =
    response && typeof response === "object" && "data" in response
      ? (response as ApiCustomerGroupResponse | { data: ApiCustomerGroup }).data
      : (response as ApiCustomerGroup)

  if (!group || typeof group !== "object" || group.id == null) {
    throw new Error("Customer group not found")
  }

  return mapApiCustomerGroupToCustomerGroup(group)
}

export const promotionQueries = {
  offers: (params: OfferListParams = {}) =>
    queryOptions({
      queryKey: promotionKeys.offers(params),
      queryFn: () => fetchOffers(params),
      placeholderData: (previous) => previous,
    }),

  offer: (offerId: string) =>
    queryOptions({
      queryKey: promotionKeys.offer(offerId),
      queryFn: () => fetchOfferDetail(offerId),
      enabled: Boolean(offerId),
    }),

  apiOffer: (offerId: string) =>
    queryOptions({
      queryKey: [...promotionKeys.offer(offerId), "api"] as const,
      queryFn: () => fetchApiOffer(offerId),
      enabled: Boolean(offerId),
    }),

  giftCards: () =>
    queryOptions({
      queryKey: promotionKeys.giftCards(),
      queryFn: () => fetchGiftcards(),
    }),

  apiGiftcard: (giftcardId: string) =>
    queryOptions({
      queryKey: [...promotionKeys.giftCard(giftcardId), "api"] as const,
      queryFn: () => fetchApiGiftcard(giftcardId),
      enabled: Boolean(giftcardId),
    }),

  customerGroups: () =>
    queryOptions({
      queryKey: promotionKeys.customerGroups(),
      queryFn: () => fetchCustomerGroups(),
    }),

  customerGroup: (groupId: string) =>
    queryOptions({
      queryKey: promotionKeys.customerGroup(groupId),
      queryFn: () => fetchCustomerGroup(groupId),
      enabled: Boolean(groupId),
    }),

  specialGiftOffers: () =>
    queryOptions({
      queryKey: promotionKeys.specialGiftOffers(),
      queryFn: () => fetchSpecialGiftOffers(),
    }),

  specialGiftOffer: (offerId: string) =>
    queryOptions({
      queryKey: promotionKeys.specialGiftOffer(offerId),
      queryFn: () => fetchSpecialGiftOffer(offerId),
      enabled: Boolean(offerId),
    }),

  deliveryFeeDiscounts: () =>
    queryOptions({
      queryKey: promotionKeys.deliveryFeeDiscounts(),
      queryFn: () => fetchDeliveryFeeDiscounts(),
    }),

  deliveryFeeDiscount: (discountId: string) =>
    queryOptions({
      queryKey: promotionKeys.deliveryFeeDiscount(discountId),
      queryFn: () => fetchDeliveryFeeDiscount(discountId),
      enabled: Boolean(discountId),
    }),

  deliveryFeeDiscountReport: (discountId: string) =>
    queryOptions({
      queryKey: promotionKeys.deliveryFeeDiscountReport(discountId),
      queryFn: () => fetchDeliveryFeeDiscountReport(discountId),
      enabled: Boolean(discountId),
    }),
}

async function fetchSpecialGiftOffers(): Promise<SpecialGiftOffer[]> {
  const response = await api.get<
    ApiSpecialGiftOffersResponse | ApiSpecialGiftOffer[] | { data: ApiSpecialGiftOffer[] }
  >(promotionEndpoints.specialGiftOffers)

  const offers = Array.isArray(response)
    ? response
    : Array.isArray((response as ApiSpecialGiftOffersResponse)?.data)
      ? (response as ApiSpecialGiftOffersResponse).data
      : []

  return offers.map(mapApiSpecialGiftOfferToSpecialGiftOffer)
}

async function fetchSpecialGiftOffer(offerId: string): Promise<SpecialGiftOffer> {
  const response = await api.get<
    ApiSpecialGiftOfferResponse | ApiSpecialGiftOffer | { data: ApiSpecialGiftOffer }
  >(promotionEndpoints.specialGiftOffer(offerId))

  const offer =
    response && typeof response === "object" && "data" in response
      ? (response as ApiSpecialGiftOfferResponse | { data: ApiSpecialGiftOffer }).data
      : (response as ApiSpecialGiftOffer)

  if (!offer || typeof offer !== "object" || offer.id == null) {
    throw new Error("Special offer not found")
  }

  return mapApiSpecialGiftOfferToSpecialGiftOffer(offer)
}

async function fetchDeliveryFeeDiscounts(): Promise<DeliveryFeeDiscount[]> {
  const response = await api.get<
    | ApiDeliveryFeeDiscountsResponse
    | ApiDeliveryFeeDiscount[]
    | { data: ApiDeliveryFeeDiscount[] }
  >(promotionEndpoints.deliveryFeeDiscounts)

  const campaigns = Array.isArray(response)
    ? response
    : Array.isArray((response as ApiDeliveryFeeDiscountsResponse)?.data)
      ? (response as ApiDeliveryFeeDiscountsResponse).data
      : []

  return campaigns.map(mapApiDeliveryFeeDiscountToDeliveryFeeDiscount)
}

async function fetchDeliveryFeeDiscount(
  discountId: string
): Promise<DeliveryFeeDiscount> {
  const response = await api.get<
    | ApiDeliveryFeeDiscountResponse
    | ApiDeliveryFeeDiscount
    | { data: ApiDeliveryFeeDiscount }
  >(promotionEndpoints.deliveryFeeDiscount(discountId))

  const campaign =
    response && typeof response === "object" && "data" in response
      ? (
          response as
            | ApiDeliveryFeeDiscountResponse
            | { data: ApiDeliveryFeeDiscount }
        ).data
      : (response as ApiDeliveryFeeDiscount)

  if (!campaign || typeof campaign !== "object" || campaign.id == null) {
    throw new Error("Delivery fee discount not found")
  }

  return mapApiDeliveryFeeDiscountToDeliveryFeeDiscount(campaign)
}

async function fetchDeliveryFeeDiscountReport(
  discountId: string
): Promise<DeliveryFeeDiscountReport> {
  const response = await api.get<ApiDeliveryFeeDiscountReportResponse>(
    promotionEndpoints.deliveryFeeDiscountReport(discountId)
  )

  return mapApiDeliveryFeeDiscountReport(response)
}
