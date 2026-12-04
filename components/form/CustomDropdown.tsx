import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"

interface CustomDropdownProps {
    title: string
    data: { text: string }[]
    handleChange: (val: string) => void
}

function CustomDropdown({ title, data, handleChange }: CustomDropdownProps) {
    return (
        <Select<string> onValueChange={(val) => handleChange(val ?? "")}>
            <SelectTrigger className="w-full">
                <SelectValue placeholder={title} />
            </SelectTrigger>
            <SelectContent>
                {data.map((d) => (
                    <SelectItem value={d.text} key={d.text}>{d.text}</SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
export default CustomDropdown