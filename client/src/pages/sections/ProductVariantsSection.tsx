import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const variantFields = [
  {
    id: "mrp",
    label: "MRP",
    required: true,
    type: "input",
    placeholder: "₹ 0",
  },
  {
    id: "offer",
    label: "Offer",
    required: false,
    type: "select",
    placeholder: "0% Off",
  },
  {
    id: "sellingPrice",
    label: "Selling Price",
    required: false,
    type: "input",
    placeholder: "₹ 0",
  },
];

export const ProductVariantsSection = (): JSX.Element => {
  return (
    <section className="w-full">
      <div className="flex gap-3 p-4 rounded-[5px] border-[0.5px] border-solid border-[#b4b4b4]">
        {variantFields.map((field) => (
          <div key={field.id} className="flex-1 flex flex-col gap-1">
            <Label className="flex items-center h-5 font-sub-heading font-[number:var(--sub-heading-font-weight)] text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
              {field.required && (
                <span className="font-[number:var(--sub-heading-font-weight)] text-[#b80821] font-sub-heading [font-style:var(--sub-heading-font-style)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] text-[length:var(--sub-heading-font-size)]">
                  *
                </span>
              )}
              <span className="text-black">{field.label}</span>
            </Label>

            {field.type === "input" ? (
              <Input
                className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-solid border-[#eaeaea] text-[#b4b4b4] [font-family:'Inter',Helvetica] font-normal text-sm"
                placeholder={field.placeholder}
              />
            ) : (
              <Select>
                <SelectTrigger className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-solid border-[#eaeaea] text-[#b4b4b4] [font-family:'Inter',Helvetica] font-normal text-sm">
                  <SelectValue placeholder={field.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0% Off</SelectItem>
                  <SelectItem value="5">5% Off</SelectItem>
                  <SelectItem value="10">10% Off</SelectItem>
                  <SelectItem value="15">15% Off</SelectItem>
                  <SelectItem value="20">20% Off</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
