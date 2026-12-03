"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { promotionMutations } from "../api/mutations"
import { promotionKeys } from "../api/keys"
import { toast } from "@/lib/toast"

export function useCreateOffer() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.createOffer,
    onSuccess: (result) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({ queryKey: promotionKeys.all })
      toast.success("Promotion created successfully")
    },
    onError: () => {
      toast.error("Failed to create promotion. Please try again.")
    },
  })

  return {
    createOffer: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useUpdateOffer() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.updateOffer,
    onSuccess: (result, { offerId }) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      if (result.data) {
        queryClient.setQueryData(promotionKeys.offer(offerId), result.data)
      }

      void queryClient.invalidateQueries({ queryKey: promotionKeys.all })
      toast.success("Promotion updated successfully")
    },
    onError: () => {
      toast.error("Failed to update promotion. Please try again.")
    },
  })

  return {
    updateOffer: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useDeleteOffer() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.deleteOffer,
    onSuccess: (result) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({ queryKey: promotionKeys.all })
      toast.success("Promotion deleted successfully")
    },
    onError: () => {
      toast.error("Failed to delete promotion. Please try again.")
    },
  })

  return {
    deleteOffer: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useCreateGiftcard() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.createGiftcard,
    onSuccess: (result) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({ queryKey: promotionKeys.all })
      toast.success("Gift card created successfully")
    },
    onError: () => {
      toast.error("Failed to create gift card. Please try again.")
    },
  })

  return {
    createGiftcard: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useUpdateGiftcard() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.updateGiftcard,
    onSuccess: (result) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({ queryKey: promotionKeys.all })
      toast.success("Gift card updated successfully")
    },
    onError: () => {
      toast.error("Failed to update gift card. Please try again.")
    },
  })

  return {
    updateGiftcard: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useCreateCustomerGroup() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.createCustomerGroup,
    onSuccess: (result) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({
        queryKey: promotionKeys.customerGroups(),
      })
      toast.success("Customer group created")
    },
    onError: () => {
      toast.error("Failed to create customer group. Please try again.")
    },
  })

  return {
    createCustomerGroup: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useUpdateCustomerGroup() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.updateCustomerGroup,
    onSuccess: (result, variables) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({
        queryKey: promotionKeys.customerGroups(),
      })
      void queryClient.invalidateQueries({
        queryKey: promotionKeys.customerGroup(variables.groupId),
      })
      toast.success("Customer group updated")
    },
    onError: () => {
      toast.error("Failed to update customer group. Please try again.")
    },
  })

  return {
    updateCustomerGroup: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useCreateSpecialGiftOffer() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.createSpecialGiftOffer,
    onSuccess: (result) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({
        queryKey: promotionKeys.specialGiftOffers(),
      })
      toast.success("Special offer created")
    },
    onError: () => {
      toast.error("Failed to create special offer. Please try again.")
    },
  })

  return {
    createSpecialGiftOffer: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useUpdateSpecialGiftOffer() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.updateSpecialGiftOffer,
    onSuccess: (result, variables) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({
        queryKey: promotionKeys.specialGiftOffers(),
      })
      void queryClient.invalidateQueries({
        queryKey: promotionKeys.specialGiftOffer(variables.offerId),
      })
      toast.success("Special offer updated")
    },
    onError: () => {
      toast.error("Failed to update special offer. Please try again.")
    },
  })

  return {
    updateSpecialGiftOffer: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useDeleteSpecialGiftOffer() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.deleteSpecialGiftOffer,
    onSuccess: (result, offerId) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({
        queryKey: promotionKeys.specialGiftOffers(),
      })
      void queryClient.removeQueries({
        queryKey: promotionKeys.specialGiftOffer(offerId),
      })
      toast.success("Special offer deleted")
    },
    onError: () => {
      toast.error("Failed to delete special offer. Please try again.")
    },
  })

  return {
    deleteSpecialGiftOffer: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useCreateDeliveryFeeDiscount() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.createDeliveryFeeDiscount,
    onSuccess: (result) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({
        queryKey: promotionKeys.deliveryFeeDiscounts(),
      })
      toast.success("Delivery fee discount created")
    },
    onError: () => {
      toast.error("Failed to create delivery fee discount. Please try again.")
    },
  })

  return {
    createDeliveryFeeDiscount: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useUpdateDeliveryFeeDiscount() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.updateDeliveryFeeDiscount,
    onSuccess: (result, variables) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({
        queryKey: promotionKeys.deliveryFeeDiscounts(),
      })
      void queryClient.invalidateQueries({
        queryKey: promotionKeys.deliveryFeeDiscount(variables.discountId),
      })
      toast.success("Delivery fee discount updated")
    },
    onError: () => {
      toast.error("Failed to update delivery fee discount. Please try again.")
    },
  })

  return {
    updateDeliveryFeeDiscount: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}

export function useUpdateDeliveryFeeDiscountStatus() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...promotionMutations.updateDeliveryFeeDiscountStatus,
    onSuccess: (result, variables) => {
      if (!result.success) {
        toast.error(result.error)
        return
      }

      void queryClient.invalidateQueries({
        queryKey: promotionKeys.deliveryFeeDiscounts(),
      })
      void queryClient.invalidateQueries({
        queryKey: promotionKeys.deliveryFeeDiscount(variables.discountId),
      })
      toast.success(
        variables.is_enabled ? "Campaign enabled" : "Campaign paused"
      )
    },
    onError: () => {
      toast.error("Failed to update campaign status. Please try again.")
    },
  })

  return {
    updateDeliveryFeeDiscountStatus: mutation.mutateAsync,
    isPending: mutation.isPending,
  }
}
