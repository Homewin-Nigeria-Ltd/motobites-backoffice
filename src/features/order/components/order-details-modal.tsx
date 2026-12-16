"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

import { useSession } from "@/features/auth/hooks/use-session"
import { isSalesRep } from "@/features/offline-order/utils/admin-role"
import { OrderAssigneeDialog } from "@/features/order/components/order-assignee-dialog"
import { OrderAssigneeField } from "@/features/order/components/order-assignee-field"
import { OrderReceiptModal } from "@/features/order/components/order-receipt-modal"
import { OrderRejectionDetails } from "@/features/order/components/order-rejection-details"
import { OrderReviewActions } from "@/features/order/components/order-review-actions"
import {
  useBroadcastRider,
  useExtendPrepTime,
  useUpdateOrderStatus,
} from "@/features/order/hooks/use-order-mutations"
import { useOrderDetail } from "@/features/order/hooks/use-order-queries"
import type {
  ApiOrderPaymentBreakdown,
  OrderAssigneeType,
} from "@/features/order/types"
import {
  OrderStatus,
} from "@/features/order/enums/order-status"
import {
  formatGiftAddress,
  formatOrderReviewRemark,
  formatOrderReviewText,
  formatOrderTiming,
  getOrderCustomerCareAssignee,
  getOrderItemAddons,
  getPaymentBreakdownLines,
} from "@/features/order/utils/order-detail"
import {
  formatKoboAmount,
  formatNairaAmount,
} from "@/features/order/utils/currency"
import { formatDate } from "@/features/order/utils/date"
import { canReviewOrder } from "@/features/order/utils/order-rejection"
import { formatOrderStatusKey } from "@/features/order/utils/order-status"
import { BaseModal } from "@/components/ui/base-modal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { AppLoader } from "@/components/ui/app-loader"
import { Icons } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { OrderMap } from "@/features/order/components/order-map"
import { getOrderMapCoordinates } from "@/features/order/utils/coordinates"
import { toImageSrc } from "@/lib/image-url"

const ADMIN_STATUS_OPTIONS = Object.values(OrderStatus)

const detailGrid2 = "grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2"
const detailField = "min-w-0 space-y-2"
const detailLabel = "text-sm font-normal text-muted-foreground"
const detailValue = "text-sm text-foreground"
const actionLink =
  "h-auto p-0 text-sm font-medium text-primary underline-offset-4 hover:underline"

type OrderDetailsModalProps = {
  orderId: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function OrderDetailsModal({
  orderId,
  open,
  onOpenChange,
}: OrderDetailsModalProps) {
  const { data: session } = useSession()
  const { data: order, isPending, isError, error } = useOrderDetail(
    orderId,
    open
  )
  const { updateStatus, isPending: isUpdatingStatus } = useUpdateOrderStatus()
  const { extendPrepTime, isPending: isExtendingPrepTime } = useExtendPrepTime()
  const { broadcastRider, isPending: isBroadcastingRider } = useBroadcastRider()
  const [assigneeDialogType, setAssigneeDialogType] =
    useState<OrderAssigneeType | null>(null)
  const [receiptOpen, setReceiptOpen] = useState(false)

  if (!open || !orderId) {
    return null
  }

  if (isError) {
    throw error
  }

  const modalProps = {
    title: "Order Details",
    open,
    onOpenChange,
    layout: "detail" as const,
    size: "xl" as const,
    className: "max-w-[43.75rem]",
    bodyClassName: "font-ui",
  }

  if (isPending || !order) {
    return (
      <BaseModal {...modalProps}>
        <AppLoader className="min-h-64" />
      </BaseModal>
    )
  }

  const mapCoords = getOrderMapCoordinates(order.map)
  const customerRemark =
    formatOrderReviewRemark(order.reviews?.customer) ??
    formatOrderReviewRemark(order.customer_remark)
  const customerCareAssignee = getOrderCustomerCareAssignee(order)

  const currentAssigneeId =
    assigneeDialogType != null
      ? order.assignments[assigneeDialogType]?.id ?? null
      : null

  return (
    <>
    <BaseModal {...modalProps}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:h-36 sm:w-44">
          <Image
            src={toImageSrc(order.item.image)}
            alt={order.item.name}
            fill
            className="object-cover"
            sizes="176px"
            priority
          />
        </div>
        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="w-fit rounded-full border-0 bg-secondary px-3 py-1 text-xs font-medium text-primary"
            >
              Order {order.order_number}
            </Badge>
            {order.fulfillment_branch?.name ? (
              <Badge
                variant="outline"
                className="flex items-center gap-1 rounded-full border-primary/30 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary"
              >
                <Icons.mapPin className="size-3 text-primary" />
                {order.fulfillment_branch.name}
              </Badge>
            ) : null}
            <Badge
              variant="secondary"
              className={cn(
                "w-fit rounded-full border-0 px-3 py-1 text-xs font-medium",
                order.is_gift || order.gift
                  ? "bg-primary/10 text-primary"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {order.is_gift || order.gift ? "Gift" : "Not a gift"}
            </Badge>
            <Badge
              variant="secondary"
              className={cn(
                "w-fit rounded-full border-0 px-3 py-1 text-xs font-medium",
                order.is_pickup
                  ? "bg-primary/10 text-primary"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {order.is_pickup ? "Pickup" : "Delivery"}
            </Badge>
          </div>
          <h2 className="text-xl font-semibold leading-tight text-foreground">
            {order.item.name}
          </h2>
          {order.customer_note ? (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {order.customer_note}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {order.items?.length ? (
          <div className={detailField}>
            <Label className={detailLabel}>Ordered Items</Label>
            <ul className="space-y-3">
              {order.items.map((item) => {
                const addons = getOrderItemAddons(item)

                return (
                  <li key={item.id} className="space-y-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className={cn(detailValue, "font-medium")}>
                        {item.name} × {item.quantity}
                      </p>
                      <p className={cn(detailValue, "shrink-0 font-medium")}>
                        {formatNairaAmount(item.subtotal)}
                      </p>
                    </div>
                    {addons.length > 0 ? (
                      <ul className="space-y-0.5 pl-3">
                        {addons.map((addon) => (
                          <li
                            key={String(addon.id)}
                            className="flex justify-between gap-3 text-sm text-muted-foreground"
                          >
                            <span>
                              {addon.name}
                              {addon.quantity && addon.quantity > 1
                                ? ` × ${addon.quantity}`
                                : ""}
                            </span>
                            {typeof addon.price === "number" ? (
                              <span className="shrink-0">
                                {formatNairaAmount(addon.price)}
                              </span>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}

        <div className={detailGrid2}>
          <div className={detailField}>
            <Label className={detailLabel}>Customer Name</Label>
            {order.customer?.id != null ? (
              <Link
                href={`/customers/${order.customer.id}`}
                onClick={() => onOpenChange(false)}
                className={cn(
                  detailValue,
                  "font-medium text-primary underline-offset-4 hover:underline"
                )}
              >
                {order.customer.name ?? order.customer_name}
              </Link>
            ) : (
              <p className={cn(detailValue, "font-medium")}>{order.customer_name}</p>
            )}
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Fulfillment Branch</Label>
            <p className={cn(detailValue, "font-medium")}>
              {order.fulfillment_branch?.name ?? "Central Kitchen / All Branches"}
            </p>
          </div>
          {order.customer?.phone ? (
            <div className={detailField}>
              <Label className={detailLabel}>Customer Phone</Label>
              <p className={cn(detailValue, "font-medium")}>{order.customer.phone}</p>
            </div>
          ) : null}
          {order.customer?.email ? (
            <div className={detailField}>
              <Label className={detailLabel}>Customer Email</Label>
              <p className={cn(detailValue, "font-medium")}>{order.customer.email}</p>
            </div>
          ) : null}
          <div className={detailField}>
            <Label className={detailLabel}>Delivery Address</Label>
            <p className={cn(detailValue, "font-medium")}>{order.delivery_address}</p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Amount Paid</Label>
            <p className={cn(detailValue, "font-medium")}>{order.amount_paid_formatted}</p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Service Fee</Label>
            <p className={cn(detailValue, "font-medium")}>
              {typeof order.payment_breakdown?.charges?.service_fee_kobo ===
              "number"
                ? formatKoboAmount(
                    order.payment_breakdown.charges.service_fee_kobo,
                    order.payment_breakdown.currency
                  )
                : "—"}
            </p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Rider Tip</Label>
            <p className={cn(detailValue, "font-medium")}>
              {typeof order.payment_breakdown?.charges?.rider_tip_kobo ===
              "number"
                ? formatKoboAmount(
                    order.payment_breakdown.charges.rider_tip_kobo,
                    order.payment_breakdown.currency
                  )
                : "—"}
            </p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Delivery Campaign</Label>
            <p className={cn(detailValue, "font-medium")}>
              {order.payment_breakdown?.reductions?.delivery_campaign?.name?.trim() ||
                "—"}
            </p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Delivery Campaign Discount</Label>
            <p className={cn(detailValue, "font-medium")}>
              {typeof order.payment_breakdown?.reductions
                ?.delivery_campaign_discount_kobo === "number" &&
              order.payment_breakdown.reductions
                .delivery_campaign_discount_kobo > 0
                ? `−${formatKoboAmount(
                    order.payment_breakdown.reductions
                      .delivery_campaign_discount_kobo,
                    order.payment_breakdown.currency
                  )}`
                : "—"}
            </p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Gift Voucher</Label>
            <p className={cn(detailValue, "font-medium")}>
              {typeof order.payment_breakdown?.reductions?.gift_voucher_kobo ===
                "number" &&
              order.payment_breakdown.reductions.gift_voucher_kobo > 0
                ? `−${formatKoboAmount(
                    order.payment_breakdown.reductions.gift_voucher_kobo,
                    order.payment_breakdown.currency
                  )}`
                : "—"}
            </p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Order Date</Label>
            <p className={cn(detailValue, "font-medium")}>
              {order.created_at ? formatDate(order.created_at) : "—"}
            </p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Promo Code</Label>
            {order.promo_code ? (
              <p className={cn(detailValue, "font-medium")}>
                {order.promo_code.code}
                {order.promo_code.title ? (
                  <span className="font-normal text-muted-foreground">
                    {" "}
                    — {order.promo_code.title}
                  </span>
                ) : null}
              </p>
            ) : (
              <p className={cn(detailValue, "font-medium")}>—</p>
            )}
          </div>
        </div>

        {order.is_gift || order.gift ? (
          <div className={detailField}>
            <Label className={detailLabel}>Gift Details</Label>
            <div className={detailGrid2}>
              <div className={detailField}>
                <Label className={detailLabel}>Recipient Name</Label>
                <p className={cn(detailValue, "font-medium")}>
                  {order.gift?.recipient_name || "—"}
                </p>
              </div>
              <div className={detailField}>
                <Label className={detailLabel}>Recipient Phone</Label>
                <p className={cn(detailValue, "font-medium")}>
                  {order.gift?.recipient_phone || "—"}
                </p>
              </div>
              <div className={detailField}>
                <Label className={detailLabel}>Recipient Email</Label>
                <p className={cn(detailValue, "font-medium")}>
                  {order.gift?.recipient_email || "—"}
                </p>
              </div>
              <div className={detailField}>
                <Label className={detailLabel}>Notify Recipient</Label>
                <p className={cn(detailValue, "font-medium")}>
                  {order.gift?.notify_recipient ? "Yes" : "No"}
                </p>
              </div>
              <div className={detailField}>
                <Label className={detailLabel}>Gift Address</Label>
                <p className={cn(detailValue, "font-medium")}>
                  {formatGiftAddress(order.gift?.delivery_address) || "—"}
                </p>
              </div>
              <div className={detailField}>
                <Label className={detailLabel}>Gift Message</Label>
                <p className={cn(detailValue, "font-medium")}>
                  {order.gift?.message || "—"}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        <div className={detailGrid2}>
          <div className={detailField}>
            <Label className={detailLabel}>Payment Method</Label>
            <div className={cn(detailValue, "space-y-1.5")}>
              <p className="font-medium">{order.payment.method}</p>
              {order.payment.receipt_available ? (
                <Button
                  type="button"
                  variant="link"
                  className={actionLink}
                  onClick={() => setReceiptOpen(true)}
                >
                  View Receipt
                </Button>
              ) : null}
            </div>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Status</Label>
            <div className={cn(detailValue, "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center")}>
              <Badge
                variant="secondary"
                className="h-9 min-w-40 rounded-full border-0 bg-[#E8F4FC] px-4 text-sm font-medium text-[#1E6BB8]"
              >
                {formatOrderStatusKey(order.status)}
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isUpdatingStatus}
                    className="h-9 w-fit gap-2 rounded-lg border-border bg-background px-4 font-normal shadow-none"
                  >
                    {isUpdatingStatus ? "Updating…" : "Update status"}
                    <Icons.chevronDown size={16} className="opacity-70" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {ADMIN_STATUS_OPTIONS.map((value) => (
                    <DropdownMenuItem
                      key={value}
                      disabled={isUpdatingStatus || order.status === value}
                      onClick={() => {
                        if (!orderId || order.status === value) return
                        updateStatus({ orderId, status: value })
                      }}
                    >
                      {formatOrderStatusKey(value)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {order.payment_breakdown ? (
          <OrderPaymentBreakdown breakdown={order.payment_breakdown} />
        ) : null}

        {canReviewOrder(order) && isSalesRep(session?.user) ? (
          <div className={detailField}>
            <Label className={detailLabel}>Accept / Decline Order</Label>
            <OrderReviewActions
              orderId={orderId}
              onAccepted={() => onOpenChange(false)}
              onRejected={() => onOpenChange(false)}
            />
          </div>
        ) : null}

        <OrderRejectionDetails order={order} />

        <div className={detailGrid2}>
          <div className={detailField}>
            <Label className={detailLabel}>Assigned Chef</Label>
            <div className={detailValue}>
              <OrderAssigneeField
                assignee={order.assignments.chef}
                assignLabel="Assign Chef"
                changeLabel="Change Assigned Chef"
                onChangeClick={() => setAssigneeDialogType("chef")}
              />
            </div>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Estimated Preparation Time</Label>
            <div className={cn(detailValue, "flex flex-wrap items-center gap-x-2 gap-y-1")}>
              <span className="font-medium">
                {order.timing.estimated_preparation_minutes} Mins
              </span>
              <Button
                type="button"
                variant="link"
                className={actionLink}
                disabled={isExtendingPrepTime}
                onClick={() => extendPrepTime({ orderId })}
              >
                {isExtendingPrepTime ? "Extending…" : "Increase by 5 minute"}
              </Button>
            </div>
          </div>
        </div>

        <div className={detailGrid2}>
          <div className={detailField}>
            <Label className={detailLabel}>Assigned MotoPolit (Rider)</Label>
            <div
              className={cn(
                detailValue,
                "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center"
              )}
            >
              <OrderAssigneeField
                assignee={order.assignments.rider}
                assignLabel="Assign MotoPilot"
                changeLabel="Change Assigned Motopolit"
                onChangeClick={() => setAssigneeDialogType("rider")}
              />
              <Button
                type="button"
                variant="outline"
                className="h-9 w-fit shrink-0 rounded-lg border-border bg-background px-4 font-normal shadow-none"
                disabled={isBroadcastingRider}
                onClick={() => broadcastRider({ orderId })}
              >
                {isBroadcastingRider ? "Broadcasting…" : "Broadcast Rider"}
              </Button>
            </div>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Customer&apos;s Confirmation Code</Label>
            <div className={cn(detailValue, "flex gap-2")}>
              {order.confirmation_code_digits.map((digit, index) => (
                <span
                  key={`${digit}-${index}`}
                  className="flex size-11 items-center justify-center rounded-lg border-2 border-primary bg-primary text-lg font-semibold text-primary-foreground"
                >
                  {digit}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={detailGrid2}>
          <div className={detailField}>
            <Label className={detailLabel}>Accepted At</Label>
            <p className={cn(detailValue, "font-medium")}>
              {formatOrderTiming(order.timing.accepted_at)}
            </p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Preparing At</Label>
            <p className={cn(detailValue, "font-medium")}>
              {formatOrderTiming(order.timing.preparing_at)}
            </p>
          </div>
        </div>

        <div className={detailGrid2}>
          <div className={detailField}>
            <Label className={detailLabel}>Ready At</Label>
            <p className={cn(detailValue, "font-medium")}>
              {formatOrderTiming(order.timing.ready_at)}
            </p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Pick-up Time</Label>
            <p className={cn(detailValue, "font-medium")}>
              {formatOrderTiming(
                order.timing.pickup_time ?? order.timing.picked_up_at
              )}
            </p>
          </div>
        </div>

        <div className={detailGrid2}>
          <div className={detailField}>
            <Label className={detailLabel}>Delivery Time</Label>
            <p className={cn(detailValue, "font-medium")}>
              {formatOrderTiming(
                order.timing.delivered_at ?? order.timing.delivered_at_iso
              )}
            </p>
          </div>
        </div>

        <div className={detailField}>
          <Label className={detailLabel}>Assigned Customer Care Representative</Label>
          <div className={detailValue}>
            <OrderAssigneeField
              assignee={customerCareAssignee}
              assignLabel="Assign Representative"
              changeLabel="Change"
              onChangeClick={() => setAssigneeDialogType("support")}
            />
          </div>
        </div>
      </div>

      <OrderMap
        kitchen={mapCoords.kitchen}
        customer={mapCoords.customer}
        height="220px"
        className="w-full"
      />

      <div className="grid grid-cols-1 gap-8 border-t border-border pt-8 md:grid-cols-2">
        <div className="flex flex-col gap-8">
          <div className={detailField}>
            <Label className={detailLabel}>Customer&apos;s Review</Label>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {formatOrderReviewText(
                order.reviews?.customer ?? order.customer_review
              )}
            </p>
          </div>
          <div className={detailField}>
            <Label className={detailLabel}>Rider&apos;s Review</Label>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {formatOrderReviewText(order.reviews?.rider)}
            </p>
          </div>
        </div>
        <div className={detailField}>
          <Label className={detailLabel}>Customer Remark</Label>
          {customerRemark ? (
            <span className="text-3xl leading-none">{customerRemark}</span>
          ) : (
            <span className="text-muted-foreground">—</span>
          )}
        </div>
      </div>
    </BaseModal>

    {assigneeDialogType ? (
      <OrderAssigneeDialog
        open
        onOpenChange={(next) => {
          if (!next) setAssigneeDialogType(null)
        }}
        orderId={orderId}
        type={assigneeDialogType}
        currentAssigneeId={currentAssigneeId}
      />
    ) : null}

    <OrderReceiptModal
      open={receiptOpen}
      onOpenChange={setReceiptOpen}
      orderId={orderId}
      order={order}
    />
    </>
  )
}

function BreakdownRow({
  label,
  kobo,
  currency,
  negative,
  strong,
}: {
  label: string
  kobo: number | null
  currency: string
  negative?: boolean
  strong?: boolean
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className={strong ? "font-medium text-foreground" : "text-muted-foreground"}>
        {label}
      </span>
      <span
        className={cn(
          "shrink-0",
          strong ? "font-medium text-foreground" : "text-foreground"
        )}
      >
        {kobo == null
          ? "—"
          : `${negative ? "−" : ""}${formatKoboAmount(kobo, currency)}`}
      </span>
    </div>
  )
}

function OrderPaymentBreakdown({
  breakdown,
}: {
  breakdown: ApiOrderPaymentBreakdown
}) {
  const { currency, charges, reductions, amountDueKobo, payment } =
    getPaymentBreakdownLines(breakdown)

  return (
    <div className={detailField}>
      <Label className={detailLabel}>Payment Breakdown</Label>
      <div className={cn(detailValue, "space-y-1.5")}>
        {charges.map((line) => (
          <BreakdownRow
            key={line.label}
            label={line.label}
            kobo={line.kobo}
            currency={currency}
          />
        ))}
        {reductions.map((line) => (
          <BreakdownRow
            key={line.label}
            label={line.label}
            kobo={line.kobo}
            currency={currency}
            negative
          />
        ))}
        {typeof amountDueKobo === "number" ? (
          <BreakdownRow
            label="Amount due"
            kobo={amountDueKobo}
            currency={currency}
            strong
          />
        ) : null}
        {payment ? (
          <>
            {typeof payment.charged_amount_kobo === "number" ? (
              <BreakdownRow
                label={
                  payment.channel
                    ? `Charged (${payment.channel})`
                    : "Charged"
                }
                kobo={payment.charged_amount_kobo}
                currency={currency}
                strong
              />
            ) : null}
            {payment.status ? (
              <p className="text-sm text-muted-foreground">
                Payment status:{" "}
                <span className="font-medium text-foreground">{payment.status}</span>
              </p>
            ) : null}
            {payment.reference ? (
              <p className="text-sm text-muted-foreground">
                Reference:{" "}
                <span className="font-medium text-foreground">{payment.reference}</span>
              </p>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  )
}
