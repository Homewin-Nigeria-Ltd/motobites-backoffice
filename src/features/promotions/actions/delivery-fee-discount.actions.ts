"use server"

import { promotionServerEndpoints } from "../api/endpoints"
import type {
  ApiDeliveryFeeDiscount,
  DeliveryFeeDiscount,
  DeliveryFeeDiscountInput,
  PromotionActionResult,
} from "../types"
import { mapApiDeliveryFeeDiscountToDeliveryFeeDiscount } from "../utils/delivery-fee-discount"
import { ApiError } from "@/lib/api/client"
import { apiServer } from "@/lib/api/server-client"

function toActionError(
  error: unknown,
  fallback: string
): PromotionActionResult {
  if (error instanceof ApiError) {
    return {
      success: false,
      error: error.message || fallback,
    }
  }

  throw error
}

export async function createDeliveryFeeDiscountAction(
  input: DeliveryFeeDiscountInput
): Promise<PromotionActionResult<DeliveryFeeDiscount>> {
  try {
    const data = await apiServer.post<ApiDeliveryFeeDiscount>(
      promotionServerEndpoints.deliveryFeeDiscounts,
      input
    )

    return {
      success: true,
      data: mapApiDeliveryFeeDiscountToDeliveryFeeDiscount(data),
    }
  } catch (error) {
    return toActionError(error, "Failed to create delivery fee discount")
  }
}

export async function updateDeliveryFeeDiscountAction(
  discountId: string,
  input: DeliveryFeeDiscountInput
): Promise<PromotionActionResult<DeliveryFeeDiscount>> {
  if (!discountId.trim()) {
    return { success: false, error: "Delivery fee discount is required" }
  }

  try {
    const data = await apiServer.put<ApiDeliveryFeeDiscount>(
      promotionServerEndpoints.deliveryFeeDiscount(discountId),
      input
    )

    return {
      success: true,
      data: mapApiDeliveryFeeDiscountToDeliveryFeeDiscount(data),
    }
  } catch (error) {
    return toActionError(error, "Failed to update delivery fee discount")
  }
}

export async function updateDeliveryFeeDiscountStatusAction(
  discountId: string,
  is_enabled: boolean
): Promise<PromotionActionResult<DeliveryFeeDiscount>> {
  if (!discountId.trim()) {
    return { success: false, error: "Delivery fee discount is required" }
  }

  try {
    const data = await apiServer.patch<ApiDeliveryFeeDiscount>(
      promotionServerEndpoints.deliveryFeeDiscountStatus(discountId),
      { is_enabled }
    )

    return {
      success: true,
      data: mapApiDeliveryFeeDiscountToDeliveryFeeDiscount(data),
    }
  } catch (error) {
    return toActionError(error, "Failed to update campaign status")
  }
}
