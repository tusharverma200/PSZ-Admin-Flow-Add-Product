import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formFields = [
  {
    id: "brand",
    label: "Brand Manufacturer",
    type: "input",
    placeholder: "Enter brand name",
    value: "",
  },
  {
    id: "warranty",
    label: "Add Warranty",
    type: "select",
    placeholder: "Select time period",
    value: "",
  },
  {
    id: "seller",
    label: "Seller Name",
    type: "input",
    placeholder: "",
    value: "Sagar Sports Club",
  },
  {
    id: "tags",
    label: "Tags",
    type: "input",
    placeholder: "",
    value: "",
  },
];

export const ProductDetailsSection = (): JSX.Element => {
  return (
    <div className="w-full p-4 rounded-[5px] border-[0.5px] border-solid border-[#b4b4b4]">
      <div className="flex flex-col gap-2.5">
        <h2 className="font-medium text-black text-sm [font-family:'Inter',Helvetica] tracking-[0] leading-[normal]">
          Product Organization
        </h2>

        {formFields.map((field) => (
          <div key={field.id} className="flex flex-col gap-[5px]">
            <Label className="font-sub-heading font-[number:var(--sub-heading-font-weight)] text-black text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
              {field.label}
            </Label>

            {field.type === "select" ? (
              <Select>
                <SelectTrigger className="w-full h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-solid border-[#eaeaea] [font-family:'Inter',Helvetica] font-normal text-[#b4b4b4] text-sm tracking-[0] leading-[normal]">
                  <SelectValue placeholder={field.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-year">1 Year</SelectItem>
                  <SelectItem value="2-years">2 Years</SelectItem>
                  <SelectItem value="3-years">3 Years</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <Input
                defaultValue={field.value}
                placeholder={field.placeholder}
                className={`w-full h-10 rounded-[5px] border-[0.5px] border-solid [font-family:'Inter',Helvetica] font-normal text-sm tracking-[0] leading-[normal] ${
                  field.value
                    ? "bg-white border-[#b4b4b4] text-[#212121]"
                    : "bg-neutral-100 border-[#eaeaea] text-[#b4b4b4] placeholder:text-[#b4b4b4]"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
