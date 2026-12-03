import { EditDeliveryFeeDiscountSection } from "@/features/promotions/sections/edit-delivery-fee-discount-section"

type EditDeliveryFeeDiscountPageProps = {
  params: Promise<{ discountId: string }>
}

export default async function EditDeliveryFeeDiscountPage({
  params,
}: EditDeliveryFeeDiscountPageProps) {
  const { discountId } = await params
  return <EditDeliveryFeeDiscountSection discountId={discountId} />
}
