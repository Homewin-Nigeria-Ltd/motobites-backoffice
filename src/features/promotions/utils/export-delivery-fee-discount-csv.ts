import { promotionEndpoints } from "@/features/promotions/api/endpoints"

function getFilenameFromDisposition(header: string | null) {
  if (!header) return null
  const match = header.match(/filename="?([^"]+)"?/i)
  return match?.[1] ?? null
}

export async function downloadDeliveryFeeDiscountCsv(discountId: string) {
  const response = await fetch(
    promotionEndpoints.deliveryFeeDiscountExport(discountId),
    {
      method: "GET",
      credentials: "include",
    }
  )

  if (!response.ok) {
    let message = "Failed to export delivery fee discount CSV"

    try {
      const data = (await response.json()) as { message?: string }
      if (data.message) {
        message = data.message
      }
    } catch {
      // ignore invalid JSON
    }

    throw new Error(message)
  }

  const blob = await response.blob()
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  const filename =
    getFilenameFromDisposition(response.headers.get("content-disposition")) ??
    `delivery-fee-discount-${discountId}-${new Date().toISOString().slice(0, 10)}.csv`

  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
