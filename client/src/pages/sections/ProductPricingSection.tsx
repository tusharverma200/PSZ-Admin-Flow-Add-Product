import { PlusIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export const ProductPricingSection = (): JSX.Element => {
  return (
    <section className="w-full">
      <Card className="border-[0.5px] border-[#b4b4b4] rounded-lg">
        <CardContent className="p-3">
          <Label className="font-sub-heading font-[number:var(--sub-heading-font-weight)] text-black text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
            Variants
          </Label>

          <div className="mt-[26px] relative">
            <div className="flex items-center gap-2.5 bg-neutral-100 rounded-[5px] border-[0.5px] border-solid border-neutral-200 px-[13px] py-2.5">
              <PlusIcon className="w-4 h-4 text-[#b4b4b4] flex-shrink-0" />
              <span className="font-button font-[number:var(--button-font-weight)] text-[#b4b4b4] text-[length:var(--button-font-size)] tracking-[var(--button-letter-spacing)] leading-[var(--button-line-height)] [font-style:var(--button-font-style)]">
                Add options, colors, size etc.
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
