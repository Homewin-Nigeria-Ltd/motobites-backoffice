"use client"

import { useFulfillmentBranches } from "@/features/restaurant/hooks/use-restaurant-queries"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const ALL_LOCATIONS_VALUE = "__all__"
const selectTriggerClassName = "h-11 w-full"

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
  const selectedValue =
    value.length === 0 ? ALL_LOCATIONS_VALUE : value[0]

  return (
    <Field>
      <FieldLabel>Delivery location</FieldLabel>
      <p className="mb-2 text-xs text-muted-foreground">
        Choose a fulfillment branch, or all locations.
      </p>
      <Select
        value={selectedValue}
        onValueChange={(next) => {
          if (next === ALL_LOCATIONS_VALUE) {
            onChange([])
            return
          }
          onChange([next])
        }}
        disabled={disabled || isPending || activeBranches.length === 0}
      >
        <SelectTrigger className={selectTriggerClassName}>
          <SelectValue
            placeholder={
              isPending
                ? "Loading locations..."
                : activeBranches.length === 0
                  ? "No locations available"
                  : "Select location"
            }
          />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_LOCATIONS_VALUE}>All locations</SelectItem>
          {activeBranches.map((branch) => (
            <SelectItem key={branch.id} value={branch.id}>
              {branch.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}
