"use client"

import {
  deliveryFeeApplicableDayOptions,
  deliveryFeeWeekendValues,
  deliveryFeeWeekdayValues,
} from "@/features/promotions/constants"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"

type ApplicableDaysFieldProps = {
  value: string[]
  onChange: (value: string[]) => void
  disabled?: boolean
}

export function ApplicableDaysField({
  value,
  onChange,
  disabled = false,
}: ApplicableDaysFieldProps) {
  const selected = new Set(value)

  const toggleDay = (day: string, checked: boolean) => {
    if (checked) {
      onChange([...value, day])
      return
    }
    onChange(value.filter((item) => item !== day))
  }

  return (
    <Field>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <FieldLabel>Applicable days</FieldLabel>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onChange([])}
          >
            All days
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onChange([...deliveryFeeWeekdayValues])}
          >
            Weekdays
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onChange([...deliveryFeeWeekendValues])}
          >
            Weekends
          </Button>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Leave empty to apply on all days.
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        {deliveryFeeApplicableDayOptions.map((day) => {
          const checked = selected.has(day.value)
          const id = `delivery-fee-day-${day.value}`

          return (
            <div key={day.value} className="flex items-center gap-2">
              <Checkbox
                id={id}
                checked={checked}
                disabled={disabled}
                onCheckedChange={(next) =>
                  toggleDay(day.value, next === true)
                }
              />
              <Label htmlFor={id} className="text-sm font-normal">
                {day.label}
              </Label>
            </div>
          )
        })}
      </div>
    </Field>
  )
}
