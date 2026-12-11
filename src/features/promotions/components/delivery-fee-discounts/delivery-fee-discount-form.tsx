"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { startOfDay } from "date-fns"
import { useRouter } from "next/navigation"
import {
  Controller,
  useForm,
  useWatch,
  type Resolver,
} from "react-hook-form"

import {
  deliveryFeeCustomerSegmentOptions,
  deliveryFeeDiscountTypeOptions,
  deliveryFeeRedemptionPolicyOptions,
  PROMOTIONS_ROUTES,
} from "@/features/promotions/constants"
import {
  useCreateDeliveryFeeDiscount,
  useUpdateDeliveryFeeDiscount,
} from "@/features/promotions/hooks/use-promotion-mutations"
import {
  deliveryFeeDiscountFormDefaults,
  deliveryFeeDiscountFormSchema,
  type DeliveryFeeDiscountFormValues,
} from "@/features/promotions/schemas/delivery-fee-discount-form.schema"
import { buildDeliveryFeeDiscountInput } from "@/features/promotions/utils/build-delivery-fee-discount-payload"
import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

import { ApplicableDaysField } from "./applicable-days-field"
import { LocationsField } from "./locations-field"

const submitButtonClassName = "h-12 rounded-xl px-8 text-base font-semibold"
const selectTriggerClassName = "h-11 w-full"

function parseIsoDate(value?: string) {
  if (!value) return undefined
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return undefined
  return new Date(year, month - 1, day)
}

type DeliveryFeeDiscountFormProps =
  | { mode: "create" }
  | {
      mode: "edit"
      discountId: string
      defaultValues: DeliveryFeeDiscountFormValues
    }

export function DeliveryFeeDiscountForm(props: DeliveryFeeDiscountFormProps) {
  const router = useRouter()
  const { createDeliveryFeeDiscount, isPending: isCreating } =
    useCreateDeliveryFeeDiscount()
  const { updateDeliveryFeeDiscount, isPending: isUpdating } =
    useUpdateDeliveryFeeDiscount()
  const isPending = props.mode === "create" ? isCreating : isUpdating

  const form = useForm<DeliveryFeeDiscountFormValues>({
    resolver: zodResolver(
      deliveryFeeDiscountFormSchema
    ) as Resolver<DeliveryFeeDiscountFormValues>,
    defaultValues:
      props.mode === "edit"
        ? props.defaultValues
        : deliveryFeeDiscountFormDefaults,
  })

  const startsAt = useWatch({ control: form.control, name: "startsAt" })
  const discountType = useWatch({
    control: form.control,
    name: "discountType",
  })
  const showDiscountValue = discountType !== "free_delivery"

  const onSubmit = form.handleSubmit(async (values) => {
    const payload = buildDeliveryFeeDiscountInput(values)

    const result =
      props.mode === "create"
        ? await createDeliveryFeeDiscount(payload)
        : await updateDeliveryFeeDiscount({
            discountId: props.discountId,
            input: payload,
          })

    if (!result.success) {
      return
    }

    router.push(PROMOTIONS_ROUTES.list)
  })

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Controller
        control={form.control}
        name="name"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Name</FieldLabel>
            <Input
              {...field}
              placeholder="e.g. December Delivery Promo"
              disabled={isPending}
              className="h-11"
            />
            {fieldState.error ? (
              <FieldError>{fieldState.error.message}</FieldError>
            ) : null}
          </Field>
        )}
      />

      <Controller
        control={form.control}
        name="description"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Description</FieldLabel>
            <Textarea
              {...field}
              rows={3}
              placeholder="e.g. Save on delivery this December"
              disabled={isPending}
            />
            {fieldState.error ? (
              <FieldError>{fieldState.error.message}</FieldError>
            ) : null}
          </Field>
        )}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Controller
          control={form.control}
          name="discountType"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Discount type</FieldLabel>
              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={isPending}
              >
                <SelectTrigger className={selectTriggerClassName}>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {deliveryFeeDiscountTypeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />

        {showDiscountValue ? (
          <Controller
            control={form.control}
            name="discountValue"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>
                  {discountType === "percentage"
                    ? "Discount value (%)"
                    : "Discount value (₦)"}
                </FieldLabel>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={field.value ?? ""}
                  onChange={(event) =>
                    field.onChange(
                      event.target.value === ""
                        ? undefined
                        : Number(event.target.value)
                    )
                  }
                  placeholder={discountType === "percentage" ? "20" : "500"}
                  disabled={isPending}
                  className="h-11"
                />
                {fieldState.error ? (
                  <FieldError>{fieldState.error.message}</FieldError>
                ) : null}
              </Field>
            )}
          />
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Controller
          control={form.control}
          name="maxDiscount"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Max discount (₦)</FieldLabel>
              <Input
                type="number"
                min="0"
                step="1"
                value={field.value ?? ""}
                onChange={(event) =>
                  field.onChange(
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value)
                  )
                }
                placeholder="e.g. 1000"
                disabled={isPending}
                className="h-11"
              />
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="minimumOrderValue"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Minimum order value (₦)</FieldLabel>
              <Input
                type="number"
                min="0"
                step="1"
                value={field.value ?? ""}
                onChange={(event) =>
                  field.onChange(
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value)
                  )
                }
                placeholder="e.g. 5000"
                disabled={isPending}
                className="h-11"
              />
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="maximumDiscountPerOrder"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Max discount per order (₦)</FieldLabel>
              <Input
                type="number"
                min="0"
                step="1"
                value={field.value ?? ""}
                onChange={(event) =>
                  field.onChange(
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value)
                  )
                }
                placeholder="e.g. 1200"
                disabled={isPending}
                className="h-11"
              />
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Controller
          control={form.control}
          name="startsAt"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Starts at</FieldLabel>
              <DatePicker
                value={field.value}
                onChange={field.onChange}
                placeholder="Select start date"
                disabled={isPending}
                aria-invalid={fieldState.invalid}
                isDateDisabled={(date) => date < startOfDay(new Date())}
              />
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="endsAt"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Ends at</FieldLabel>
              <DatePicker
                value={field.value}
                onChange={field.onChange}
                placeholder="Select end date"
                disabled={isPending}
                aria-invalid={fieldState.invalid}
                isDateDisabled={(date) => {
                  const minDate = parseIsoDate(startsAt) ?? new Date()
                  return date < startOfDay(minDate)
                }}
              />
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />
      </div>

      <Controller
        control={form.control}
        name="applicableDays"
        render={({ field }) => (
          <ApplicableDaysField
            value={field.value ?? []}
            onChange={field.onChange}
            disabled={isPending}
          />
        )}
      />

      <Controller
        control={form.control}
        name="locationIds"
        render={({ field }) => (
          <LocationsField
            value={field.value ?? []}
            onChange={field.onChange}
            disabled={isPending}
          />
        )}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Controller
          control={form.control}
          name="customerSegment"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Customer segment</FieldLabel>
              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={isPending}
              >
                <SelectTrigger className={selectTriggerClassName}>
                  <SelectValue placeholder="Select segment" />
                </SelectTrigger>
                <SelectContent>
                  {deliveryFeeCustomerSegmentOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="redemptionPolicy"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Redemption policy</FieldLabel>
              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={isPending}
              >
                <SelectTrigger className={selectTriggerClassName}>
                  <SelectValue placeholder="Select policy" />
                </SelectTrigger>
                <SelectContent>
                  {deliveryFeeRedemptionPolicyOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Controller
          control={form.control}
          name="maxUsesPerCustomer"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Max uses per customer (optional)</FieldLabel>
              <Input
                type="number"
                min="0"
                step="1"
                value={field.value ?? ""}
                onChange={(event) =>
                  field.onChange(
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value)
                  )
                }
                placeholder="Leave blank for no limit"
                disabled={isPending}
                className="h-11"
              />
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="usageLimit"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Usage limit</FieldLabel>
              <Input
                type="number"
                min="0"
                step="1"
                value={field.value ?? ""}
                onChange={(event) =>
                  field.onChange(
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value)
                  )
                }
                placeholder="e.g. 500"
                disabled={isPending}
                className="h-11"
              />
              {fieldState.error ? (
                <FieldError>{fieldState.error.message}</FieldError>
              ) : null}
            </Field>
          )}
        />
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          disabled={isPending}
          className={submitButtonClassName}
          onClick={() => router.push(PROMOTIONS_ROUTES.list)}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isPending}
          className={submitButtonClassName}
        >
          {isPending
            ? "Saving..."
            : props.mode === "edit"
              ? "Save changes"
              : "Create campaign"}
        </Button>
      </div>
    </form>
  )
}
