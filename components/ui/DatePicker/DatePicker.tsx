"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "../Button"
import { Calendar } from "../Calendar"
import { Label } from "../Label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../Popover"

export function DatePicker() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

  return (
    <div className="flex flex-col gap-3 w-full">
      <Label htmlFor="date" className="px-1">
        Date of birth
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="w-full justify-between font-normal"
          >
            {date ? date.toLocaleDateString() : "Select date"}
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72 bg-white overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            className="p-4 w-full"
            captionLayout="dropdown"
            onSelect={(date) => {
              setDate(date)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
