import { z } from "zod/v3"

import {
  deliveryFeeApplicableDayOptions,
  deliveryFeeCustomerSegmentOptions,
  deliveryFeeDiscountTypeOptions,
  deliveryFeeRedemptionPolicyOptions,
} from "@/features/promotions/constants"

const discountTypeValues = deliveryFeeDiscountTypeOptions.map(
  (option) => option.value
) as [string, ...string[]]

const customerSegmentValues = deliveryFeeCustomerSegmentOptions.map(
  (option) => option.value
) as [string, ...string[]]

const redemptionPolicyValues = deliveryFeeRedemptionPolicyOptions.map(
  (option) => option.value
) as [string, ...string[]]

const applicableDayValues = deliveryFeeApplicableDayOptions.map(
  (option) => option.value
) as [string, ...string[]]

const optionalNonNegativeNumber = z.preprocess((value) => {
  if (value === "" || value === null || value === undefined) return undefined
  return value
}, z.coerce.number().min(0).optional())

export const deliveryFeeDiscountFormSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required"),
    description: z.string().trim().min(1, "Description is required"),
    discountType: z.enum(discountTypeValues, {
      required_error: "Discount type is required",
    }),
    discountValue: optionalNonNegativeNumber,
    maxDiscount: optionalNonNegativeNumber,
    minimumOrderValue: optionalNonNegativeNumber,
    maximumDiscountPerOrder: optionalNonNegativeNumber,
    startsAt: z.string().trim().min(1, "Start date is required"),
    endsAt: z.string().trim().min(1, "End date is required"),
    applicableDays: z.array(z.enum(applicableDayValues)),
    locationIds: z.array(z.string().trim().min(1)),
    customerSegment: z.enum(customerSegmentValues, {
      required_error: "Customer segment is required",
    }),
    maxUsesPerCustomer: optionalNonNegativeNumber,
    usageLimit: optionalNonNegativeNumber,
    redemptionPolicy: z.enum(redemptionPolicyValues, {
      required_error: "Redemption policy is required",
    }),
  })
  .superRefine((values, ctx) => {
    if (values.endsAt < values.startsAt) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "End date must be on or after start date",
        path: ["endsAt"],
      })
    }

    if (values.discountType !== "free_delivery") {
      if (values.discountValue == null) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Discount value is required",
          path: ["discountValue"],
        })
      } else if (values.discountValue <= 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Discount value must be greater than zero",
          path: ["discountValue"],
        })
      }
    }

    if (
      values.discountType === "percentage" &&
      values.discountValue != null &&
      values.discountValue > 100
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Percentage cannot exceed 100",
        path: ["discountValue"],
      })
    }
  })

export type DeliveryFeeDiscountFormValues = z.infer<
  typeof deliveryFeeDiscountFormSchema
>

export const deliveryFeeDiscountFormDefaults: DeliveryFeeDiscountFormValues = {
  name: "",
  description: "",
  discountType: "percentage",
  discountValue: 20,
  maxDiscount: undefined,
  minimumOrderValue: undefined,
  maximumDiscountPerOrder: undefined,
  startsAt: "",
  endsAt: "",
  applicableDays: [],
  locationIds: [],
  customerSegment: "all",
  maxUsesPerCustomer: undefined,
  usageLimit: undefined,
  redemptionPolicy: "release_on_failure",
}
