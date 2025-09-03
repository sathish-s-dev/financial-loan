import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../Select"
import { Label } from "../Label"

type SelectFieldProps = {
  id: string
  label?: string
  options: string[]
  defaultValue?: string
  placeholder?: string
  className?: string
}

export function SelectField({
  id,
  label,
  options,
  defaultValue,
  placeholder = "Select an option",
  className = "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white",
}: SelectFieldProps) {
  return (
    <div className="flex flex-col space-y-2">
      {label && <Label htmlFor={id}>{label}</Label>}
      <Select defaultValue={defaultValue}>
        <SelectTrigger id={id} className={className}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
