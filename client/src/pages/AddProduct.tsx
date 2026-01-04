import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductDetailsSection } from "./sections/ProductDetailsSection";
import { ProductFormSection } from "./sections/ProductFormSection";
import { ProductHeaderSection } from "./sections/ProductHeaderSection";
import { ProductPricingSection } from "./sections/ProductPricingSection";
import { ProductVariantsSection } from "./sections/ProductVariantsSection";
import { SidebarNavigationSection } from "./sections/SidebarNavigationSection";

export const AddProduct = (): JSX.Element => {
  return (
    <div className="flex w-full bg-white">
      <aside className="flex-shrink-0">
        <SidebarNavigationSection />
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="w-full">
          <ProductHeaderSection />
        </header>

        <div className="flex flex-1 gap-6 p-6">
          <div className="flex-1 flex flex-col gap-6">
            <section className="w-full">
              <ProductFormSection />
            </section>

            <section className="w-full">
              <ProductVariantsSection />
            </section>

            <section className="w-full">
              <ProductPricingSection />
            </section>
          </div>

          <aside className="w-[243px] flex-shrink-0 flex flex-col gap-4">
            <section className="w-full">
              <ProductDetailsSection />
            </section>

            <div className="w-full rounded-[5px] border-[0.5px] border-solid border-[#b4b4b4] p-4">
              <div className="mb-3">
                <label className="block mb-2 font-sub-heading font-[number:var(--sub-heading-font-weight)] text-black text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
                  Material and Care
                </label>
                <Select>
                  <SelectTrigger className="w-full h-10 bg-neutral-100 border-[#eaeaea] rounded-[5px] border-[0.5px]">
                    <SelectValue
                      placeholder="Select Instructions"
                      className="text-[#b4b4b4] text-xs tracking-[0.12px]"
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="instruction1">Instruction 1</SelectItem>
                    <SelectItem value="instruction2">Instruction 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block mb-2 font-sub-heading font-[number:var(--sub-heading-font-weight)] text-black text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
                  Product weight
                </label>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    defaultValue="0.700"
                    className="flex-1 h-10 bg-white border-[#b4b4b4] rounded-[5px] border-[0.5px] text-[#212121] text-sm"
                  />
                  <Select defaultValue="kg">
                    <SelectTrigger className="w-[77px] h-10 bg-white border-[#b4b4b4] rounded-[5px] border-[0.5px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">Kg</SelectItem>
                      <SelectItem value="g">g</SelectItem>
                      <SelectItem value="lb">lb</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="w-full h-14 flex items-center bg-white rounded-lg border-[0.5px] border-solid border-[#b4b4b4] px-[15px]">
              <div className="flex items-center justify-between w-full">
                <span className="font-sub-heading font-[number:var(--sub-heading-font-weight)] text-black text-[length:var(--sub-heading-font-size)] tracking-[var(--sub-heading-letter-spacing)] leading-[var(--sub-heading-line-height)] [font-style:var(--sub-heading-font-style)]">
                  Stock Quantity
                </span>
                <div className="w-16 h-[25px] bg-neutral-100 rounded-[5px] border-[0.5px] border-solid border-neutral-200 flex items-center justify-center">
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#b4b4b4] text-sm tracking-[2.10px]">
                    100
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
