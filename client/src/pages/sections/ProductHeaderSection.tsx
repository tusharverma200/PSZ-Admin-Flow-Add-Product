import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const ProductHeaderSection = (): JSX.Element => {
  return (
    <header className="w-full">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h1 className="font-heading font-[number:var(--heading-font-weight)] text-black text-[length:var(--heading-font-size)] tracking-[var(--heading-letter-spacing)] leading-[var(--heading-line-height)] [font-style:var(--heading-font-style)]">
          Add New Product
        </h1>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="h-[27px] px-4 rounded-[18px] bg-neutral-100 border-[0.5px] border-[#eaeaea] font-button font-[number:var(--button-font-weight)] text-[#6d6d6d] text-[length:var(--button-font-size)] tracking-[var(--button-letter-spacing)] leading-[var(--button-line-height)] [font-style:var(--button-font-style)] hover:bg-neutral-200"
          >
            Cancel
          </Button>

          <Button className="h-[27px] px-4 rounded-[18px] bg-[linear-gradient(80deg,rgba(186,8,32,1)_0%,rgba(95,26,75,1)_49%,rgba(0,45,120,1)_100%)] [font-family:'Poppins',Helvetica] font-normal text-white text-sm tracking-[0] leading-[normal] hover:opacity-90">
            Save
          </Button>
        </div>
      </div>

      <Separator className="w-full" />
    </header>
  );
};
