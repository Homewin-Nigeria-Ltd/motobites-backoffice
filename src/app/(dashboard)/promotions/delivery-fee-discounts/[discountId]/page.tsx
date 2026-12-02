import { DeliveryFeeDiscountDetailSection } from "@/features/promotions/sections/delivery-fee-discount-detail-section"

type DeliveryFeeDiscountDetailPageProps = {
  params: Promise<{ discountId: string }>
}

export default async function DeliveryFeeDiscountDetailPage({
  params,
}: DeliveryFeeDiscountDetailPageProps) {
  const { discountId } = await params
  return <DeliveryFeeDiscountDetailSection discountId={discountId} />
}
