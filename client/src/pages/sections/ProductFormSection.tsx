import { ImageIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export const ProductFormSection = (): JSX.Element => {
  return (
    <section className="w-full rounded-[5px] border-[0.5px] border-solid border-[#b4b4b4] p-[17px]">
      <div className="flex flex-col gap-[10px]">
        <div className="flex flex-col gap-[3px]">
          <Label className="flex items-center justify-start h-[15px] font-sub-heading font-[number:var(--sub-heading-font-weight)] text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
            <span className="text-[#212121]">Title</span>
            <span className="text-[#c9222d]">*</span>
          </Label>
          <Input
            placeholder="Add product title"
            className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-solid border-[#eaeaea] [font-family:'Inter',Helvetica] font-normal text-sm placeholder:text-[#b4b4b4]"
          />
        </div>

        <div className="flex gap-[12px]">
          <div className="flex-1 flex flex-col gap-[5px]">
            <Label className="flex items-center justify-start h-[15px] font-sub-heading font-[number:var(--sub-heading-font-weight)] text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
              <span className="text-[#212121]">Category</span>
              <span className="text-[#c9222d]">*</span>
            </Label>
            <Select>
              <SelectTrigger className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-solid border-neutral-200 [font-family:'Inter',Helvetica] font-normal text-sm text-[#b4b4b4]">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="category1">Category 1</SelectItem>
                <SelectItem value="category2">Category 2</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 flex flex-col gap-[5px]">
            <Label className="flex items-center justify-start h-[15px] font-sub-heading font-[number:var(--sub-heading-font-weight)] text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
              <span className="text-[#212121]">Sub-Category</span>
              <span className="text-[#c9222d]">*</span>
            </Label>
            <Select>
              <SelectTrigger className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-solid border-neutral-200 [font-family:'Inter',Helvetica] font-normal text-sm text-[#b4b4b4]">
                <SelectValue placeholder="Select sub-category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="subcategory1">Sub-Category 1</SelectItem>
                <SelectItem value="subcategory2">Sub-Category 2</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-[5px]">
          <Label className="flex items-center justify-start h-[15px] font-sub-heading font-[number:var(--sub-heading-font-weight)] text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
            <span className="text-[#212121]">Description</span>
            <span className="text-[#c9222d]">*</span>
          </Label>
          <Textarea
            placeholder="Enter your product description"
            className="min-h-[90px] bg-neutral-100 rounded-[5px] border-[0.5px] border-solid border-[#eaeaea] [font-family:'Inter',Helvetica] font-normal text-sm placeholder:text-[#b4b4b4] resize-none"
          />
        </div>

        <div className="flex flex-col gap-[5px]">
          <Label className="flex items-center justify-start h-[15px] font-sub-heading font-[number:var(--sub-heading-font-weight)] text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
            <span className="text-[#212121]">Product Images</span>
            <span className="text-[#c9222d]">*</span>
          </Label>
          <div className="h-[89px] flex flex-col items-center justify-center bg-[#f8f8f8] rounded border-[0.5px] border-solid border-[#eaeaea] cursor-pointer hover:bg-[#f0f0f0] transition-colors">
            <div className="flex flex-col items-center gap-[8px]">
              <ImageIcon className="w-[17px] h-[17px] text-[#b80821]" />
              <div className="[font-family:'Inter',Helvetica] font-normal text-[#b80821] text-xs tracking-[0] leading-[normal]">
                Add Media
              </div>
              <div className="[font-family:'Inter',Helvetica] font-normal text-[#b4b4b4] text-[10px] tracking-[0] leading-[normal] whitespace-nowrap">
                Upload images or videos of this product.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
