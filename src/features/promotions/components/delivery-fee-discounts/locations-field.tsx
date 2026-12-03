"use client"

import { useFulfillmentBranches } from "@/features/restaurant/hooks/use-restaurant-queries"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"

type LocationsFieldProps = {
  value: string[]
  onChange: (value: string[]) => void
  disabled?: boolean
}

export function LocationsField({
  value,
  onChange,
  disabled = false,
}: LocationsFieldProps) {
  const { data: branches = [], isPending } = useFulfillmentBranches()
  const activeBranches = branches.filter((branch) => branch.isActive)
  const selected = new Set(value)

  const toggleLocation = (id: string, checked: boolean) => {
    if (checked) {
      onChange([...value, id])
      return
    }
    onChange(value.filter((item) => item !== id))
  }

  return (
    <Field>
      <FieldLabel>Delivery locations</FieldLabel>
      <p className="text-xs text-muted-foreground">
        Leave empty to cover all fulfillment branches.
      </p>
      {isPending ? (
        <p className="mt-3 text-sm text-muted-foreground">Loading locations...</p>
      ) : activeBranches.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">
          No fulfillment branches available.
        </p>
      ) : (
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {activeBranches.map((branch) => {
            const id = `delivery-fee-location-${branch.id}`
            const checked = selected.has(branch.id)

            return (
              <div key={branch.id} className="flex items-center gap-2">
                <Checkbox
                  id={id}
                  checked={checked}
                  disabled={disabled}
                  onCheckedChange={(next) =>
                    toggleLocation(branch.id, next === true)
                  }
                />
                <Label htmlFor={id} className="text-sm font-normal">
                  {branch.name}
                </Label>
              </div>
            )
          })}
        </div>
      )}
    </Field>
  )
}
