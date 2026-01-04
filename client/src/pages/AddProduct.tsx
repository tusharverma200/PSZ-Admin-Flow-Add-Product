import { useState, useCallback, useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, ImageIcon, Plus, GripVertical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SidebarNavigationSection } from "./sections/SidebarNavigationSection";
import { useToast } from "@/hooks/use-toast";

const CATEGORIES = {
  "Sports Equipment": ["Cricket", "Football", "Tennis", "Badminton", "Swimming"],
  "Fitness": ["Gym Equipment", "Yoga", "Cardio", "Weights", "Accessories"],
  "Outdoor": ["Camping", "Hiking", "Cycling", "Running", "Adventure"],
  "Apparel": ["Men", "Women", "Kids", "Accessories", "Footwear"],
};

const WARRANTY_OPTIONS = ["No Warranty", "6 Months", "1 Year", "2 Years", "3 Years", "5 Years"];
const MATERIAL_OPTIONS = ["Hand Wash", "Machine Wash", "Dry Clean Only", "Do Not Wash", "Spot Clean"];
const WEIGHT_UNITS = ["g", "kg", "lb", "oz"];
const OFFER_PERCENTAGES = [0, 5, 10, 15, 20, 25, 30, 40, 50];

const productSchema = z.object({
  title: z.string().min(1, "Title is required").max(150, "Title must be 150 characters or less"),
  category: z.string().min(1, "Category is required"),
  subCategory: z.string().min(1, "Sub-category is required"),
  description: z.string().min(1, "Description is required"),
  mrp: z.number().min(0, "MRP must be a positive number"),
  offerPercent: z.number().min(0).max(100),
  sellingPrice: z.number().min(0, "Selling price must be positive"),
  brand: z.string().optional(),
  warranty: z.string().optional(),
  sellerName: z.string().default("Sagar Sports Club"),
  tags: z.array(z.string()).optional(),
  materialCare: z.string().optional(),
  weight: z.number().min(0).optional(),
  weightUnit: z.string().default("kg"),
  stockQuantity: z.number().min(0).default(100),
  variants: z.array(z.object({
    name: z.string(),
    options: z.array(z.string()),
  })).optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

interface ImageFile {
  id: string;
  file: File;
  preview: string;
}

export const AddProduct = (): JSX.Element => {
  const { toast } = useToast();
  const [images, setImages] = useState<ImageFile[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [variants, setVariants] = useState<{ name: string; options: string[] }[]>([]);
  const [variantName, setVariantName] = useState("");
  const [variantOptions, setVariantOptions] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors, isValid },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      category: "",
      subCategory: "",
      description: "",
      mrp: 0,
      offerPercent: 0,
      sellingPrice: 0,
      brand: "",
      warranty: "",
      sellerName: "Sagar Sports Club",
      tags: [],
      materialCare: "",
      weight: 0.7,
      weightUnit: "kg",
      stockQuantity: 100,
      variants: [],
    },
  });

  const selectedCategory = watch("category");
  const mrp = watch("mrp");
  const offerPercent = watch("offerPercent");
  const sellingPrice = watch("sellingPrice");

  useEffect(() => {
    if (mrp > 0 && offerPercent >= 0) {
      const calculatedPrice = mrp - (mrp * offerPercent) / 100;
      setValue("sellingPrice", Math.round(calculatedPrice * 100) / 100);
    }
  }, [mrp, offerPercent, setValue]);

  const handleSellingPriceChange = (value: number) => {
    setValue("sellingPrice", value);
    if (mrp > 0 && value > 0) {
      const calculatedOffer = ((mrp - value) / mrp) * 100;
      setValue("offerPercent", Math.round(calculatedOffer));
    }
  };

  const subCategories = selectedCategory ? CATEGORIES[selectedCategory as keyof typeof CATEGORIES] || [] : [];

  const validateFile = (file: File): string | null => {
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      return "Only JPG, PNG, and WebP images are allowed";
    }
    if (file.size > 5 * 1024 * 1024) {
      return "File size must be less than 5MB";
    }
    return null;
  };

  const handleFileSelect = useCallback((files: FileList | null) => {
    if (!files) return;

    const newImages: ImageFile[] = [];
    const errors: string[] = [];

    Array.from(files).forEach((file) => {
      const error = validateFile(file);
      if (error) {
        errors.push(`${file.name}: ${error}`);
      } else {
        newImages.push({
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          file,
          preview: URL.createObjectURL(file),
        });
      }
    });

    if (errors.length > 0) {
      toast({
        title: "Some files were not added",
        description: errors.join(", "),
        variant: "destructive",
      });
    }

    if (newImages.length > 0) {
      setImages((prev) => [...prev, ...newImages]);
    }
  }, [toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const removeImage = (id: string) => {
    setImages((prev) => {
      const image = prev.find((img) => img.id === id);
      if (image) {
        URL.revokeObjectURL(image.preview);
      }
      return prev.filter((img) => img.id !== id);
    });
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = tagInput.trim();
      if (tag && !tags.includes(tag)) {
        setTags([...tags, tag]);
        setTagInput("");
      }
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const addVariant = () => {
    if (variantName.trim() && variantOptions.trim()) {
      const options = variantOptions.split(",").map((opt) => opt.trim()).filter(Boolean);
      if (options.length > 0) {
        setVariants([...variants, { name: variantName.trim(), options }]);
        setVariantName("");
        setVariantOptions("");
      }
    }
  };

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: ProductFormData) => {
    if (images.length === 0) {
      toast({
        title: "Image Required",
        description: "Please upload at least one product image",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);

    try {
      const productData = {
        ...data,
        tags,
        variants,
        images: images.map((img) => ({
          name: img.file.name,
          size: img.file.size,
          type: img.file.type,
          preview: img.preview,
        })),
        createdAt: new Date().toISOString(),
        id: `product-${Date.now()}`,
      };

      const existingProducts = JSON.parse(localStorage.getItem("products") || "[]");
      existingProducts.push(productData);
      localStorage.setItem("products", JSON.stringify(existingProducts));

      await new Promise((resolve) => setTimeout(resolve, 500));

      toast({
        title: "Product Saved",
        description: `"${data.title}" has been saved successfully!`,
      });

      handleCancel();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save product. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    reset();
    images.forEach((img) => URL.revokeObjectURL(img.preview));
    setImages([]);
    setTags([]);
    setVariants([]);
    setTagInput("");
    setVariantName("");
    setVariantOptions("");
  };

  const hasImageError = images.length === 0;

  return (
    <div className="flex w-full min-h-screen bg-white">
      <aside className="hidden md:block flex-shrink-0 w-[200px]">
        <SidebarNavigationSection />
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="w-full p-4 md:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <h1 className="font-semibold text-black text-xl md:text-2xl">
              Add New Product
            </h1>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                className="flex-1 sm:flex-none h-[34px] px-4 rounded-[18px] bg-neutral-100 border-[0.5px] border-[#eaeaea] text-[#6d6d6d] text-sm hover:bg-neutral-200"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                form="product-form"
                disabled={isSaving || !isValid || hasImageError}
                className="flex-1 sm:flex-none h-[34px] px-4 rounded-[18px] bg-[linear-gradient(80deg,rgba(186,8,32,1)_0%,rgba(95,26,75,1)_49%,rgba(0,45,120,1)_100%)] text-white text-sm hover:opacity-90 disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>

          <Separator className="w-full" />
        </header>

        <form
          id="product-form"
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col lg:flex-row flex-1 gap-6 p-4 md:p-6 pt-0 md:pt-0"
        >
          <div className="flex-1 flex flex-col gap-6">
            <section className="w-full rounded-[5px] border-[0.5px] border-solid border-[#b4b4b4] p-4">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="title" className="flex items-center text-sm font-medium">
                    <span className="text-[#212121]">Title</span>
                    <span className="text-[#c9222d] ml-0.5">*</span>
                  </Label>
                  <Input
                    id="title"
                    {...register("title")}
                    placeholder="Add product title"
                    maxLength={150}
                    aria-describedby={errors.title ? "title-error" : undefined}
                    className={`h-10 bg-neutral-100 rounded-[5px] border-[0.5px] ${
                      errors.title ? "border-red-500" : "border-[#eaeaea]"
                    }`}
                  />
                  {errors.title && (
                    <span id="title-error" className="text-red-500 text-xs" role="alert">
                      {errors.title.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 flex flex-col gap-1">
                    <Label htmlFor="category" className="flex items-center text-sm font-medium">
                      <span className="text-[#212121]">Category</span>
                      <span className="text-[#c9222d] ml-0.5">*</span>
                    </Label>
                    <Controller
                      name="category"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={(value) => {
                            field.onChange(value);
                            setValue("subCategory", "");
                          }}
                        >
                          <SelectTrigger
                            id="category"
                            className={`h-10 bg-neutral-100 rounded-[5px] border-[0.5px] ${
                              errors.category ? "border-red-500" : "border-neutral-200"
                            }`}
                            aria-describedby={errors.category ? "category-error" : undefined}
                          >
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.keys(CATEGORIES).map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.category && (
                      <span id="category-error" className="text-red-500 text-xs" role="alert">
                        {errors.category.message}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col gap-1">
                    <Label htmlFor="subCategory" className="flex items-center text-sm font-medium">
                      <span className="text-[#212121]">Sub-Category</span>
                      <span className="text-[#c9222d] ml-0.5">*</span>
                    </Label>
                    <Controller
                      name="subCategory"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={!selectedCategory}
                        >
                          <SelectTrigger
                            id="subCategory"
                            className={`h-10 bg-neutral-100 rounded-[5px] border-[0.5px] ${
                              errors.subCategory ? "border-red-500" : "border-neutral-200"
                            }`}
                            aria-describedby={errors.subCategory ? "subcategory-error" : undefined}
                          >
                            <SelectValue placeholder="Select sub-category" />
                          </SelectTrigger>
                          <SelectContent>
                            {subCategories.map((sub) => (
                              <SelectItem key={sub} value={sub}>
                                {sub}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.subCategory && (
                      <span id="subcategory-error" className="text-red-500 text-xs" role="alert">
                        {errors.subCategory.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <Label htmlFor="description" className="flex items-center text-sm font-medium">
                    <span className="text-[#212121]">Description</span>
                    <span className="text-[#c9222d] ml-0.5">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    {...register("description")}
                    placeholder="Enter your product description. Use bullet points (•) for features."
                    aria-describedby={errors.description ? "description-error" : undefined}
                    className={`min-h-[100px] bg-neutral-100 rounded-[5px] border-[0.5px] resize-none ${
                      errors.description ? "border-red-500" : "border-[#eaeaea]"
                    }`}
                  />
                  {errors.description && (
                    <span id="description-error" className="text-red-500 text-xs" role="alert">
                      {errors.description.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <Label className="flex items-center text-sm font-medium">
                    <span className="text-[#212121]">Product Images</span>
                    <span className="text-[#c9222d] ml-0.5">*</span>
                  </Label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={(e) => handleFileSelect(e.target.files)}
                    className="hidden"
                    aria-label="Upload product images"
                  />
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => e.key === "Enter" && fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`min-h-[100px] flex flex-col items-center justify-center rounded border-[0.5px] cursor-pointer transition-colors ${
                      isDragging
                        ? "bg-[#fff0f0] border-[#b80821] border-dashed"
                        : hasImageError
                        ? "bg-[#f8f8f8] border-red-300"
                        : "bg-[#f8f8f8] border-[#eaeaea] hover:bg-[#f0f0f0]"
                    }`}
                  >
                    <ImageIcon className="w-5 h-5 text-[#b80821] mb-2" />
                    <span className="text-[#b80821] text-sm font-medium">
                      {isDragging ? "Drop images here" : "Add Media"}
                    </span>
                    <span className="text-[#b4b4b4] text-xs mt-1">
                      Upload images (JPG, PNG, WebP up to 5MB)
                    </span>
                  </div>
                  {hasImageError && (
                    <span className="text-red-500 text-xs" role="alert">
                      At least one image is required
                    </span>
                  )}

                  {images.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {images.map((image) => (
                        <div
                          key={image.id}
                          className="relative group w-20 h-20 rounded-lg overflow-hidden border border-gray-200"
                        >
                          <img
                            src={image.preview}
                            alt="Product preview"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(image.id)}
                            className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label={`Remove image ${image.file.name}`}
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[8px] p-1 truncate">
                            {image.file.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            <section className="w-full rounded-[5px] border-[0.5px] border-solid border-[#b4b4b4] p-4">
              <Label className="block mb-4 font-medium text-black text-sm">
                Variants
              </Label>

              {variants.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {variants.map((variant, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2"
                    >
                      <GripVertical className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-sm">{variant.name}:</span>
                      <span className="text-sm text-gray-600">
                        {variant.options.join(", ")}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeVariant(index)}
                        className="ml-2 text-red-500 hover:text-red-700"
                        aria-label={`Remove variant ${variant.name}`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  value={variantName}
                  onChange={(e) => setVariantName(e.target.value)}
                  placeholder="Variant name (e.g., Size)"
                  className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-neutral-200 flex-1"
                />
                <Input
                  value={variantOptions}
                  onChange={(e) => setVariantOptions(e.target.value)}
                  placeholder="Options (comma separated, e.g., S, M, L)"
                  className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-neutral-200 flex-1"
                />
                <Button
                  type="button"
                  onClick={addVariant}
                  variant="outline"
                  className="h-10 px-4 whitespace-nowrap"
                  disabled={!variantName.trim() || !variantOptions.trim()}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>
            </section>

            <section className="w-full rounded-[5px] border-[0.5px] border-solid border-[#b4b4b4] p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 flex flex-col gap-1">
                  <Label htmlFor="mrp" className="flex items-center text-sm font-medium">
                    <span className="text-[#b80821]">*</span>
                    <span className="text-black ml-1">MRP</span>
                  </Label>
                  <Controller
                    name="mrp"
                    control={control}
                    render={({ field }) => (
                      <Input
                        id="mrp"
                        type="number"
                        min={0}
                        step={0.01}
                        placeholder="₹ 0"
                        value={field.value || ""}
                        onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                        className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-[#eaeaea]"
                      />
                    )}
                  />
                </div>

                <div className="flex-1 flex flex-col gap-1">
                  <Label htmlFor="offer" className="text-sm font-medium text-black">
                    Offer
                  </Label>
                  <Controller
                    name="offerPercent"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={String(field.value)}
                        onValueChange={(value) => field.onChange(parseInt(value))}
                      >
                        <SelectTrigger
                          id="offer"
                          className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-[#eaeaea]"
                        >
                          <SelectValue placeholder="0% Off" />
                        </SelectTrigger>
                        <SelectContent>
                          {OFFER_PERCENTAGES.map((percent) => (
                            <SelectItem key={percent} value={String(percent)}>
                              {percent}% Off
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                <div className="flex-1 flex flex-col gap-1">
                  <Label htmlFor="sellingPrice" className="text-sm font-medium text-black">
                    Selling Price
                  </Label>
                  <Controller
                    name="sellingPrice"
                    control={control}
                    render={({ field }) => (
                      <Input
                        id="sellingPrice"
                        type="number"
                        min={0}
                        step={0.01}
                        placeholder="₹ 0"
                        value={field.value || ""}
                        onChange={(e) => handleSellingPriceChange(parseFloat(e.target.value) || 0)}
                        className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-[#eaeaea]"
                      />
                    )}
                  />
                </div>
              </div>
            </section>
          </div>

          <aside className="w-full lg:w-[280px] flex-shrink-0 flex flex-col gap-4">
            <div className="w-full p-4 rounded-[5px] border-[0.5px] border-solid border-[#b4b4b4]">
              <h2 className="font-medium text-black text-sm mb-3">
                Product Organization
              </h2>

              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="brand" className="text-sm font-medium text-black">
                    Brand Manufacturer
                  </Label>
                  <Input
                    id="brand"
                    {...register("brand")}
                    placeholder="Enter brand name"
                    className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-[#eaeaea]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <Label htmlFor="warranty" className="text-sm font-medium text-black">
                    Add Warranty
                  </Label>
                  <Controller
                    name="warranty"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger
                          id="warranty"
                          className="h-10 bg-neutral-100 rounded-[5px] border-[0.5px] border-[#eaeaea]"
                        >
                          <SelectValue placeholder="Select time period" />
                        </SelectTrigger>
                        <SelectContent>
                          {WARRANTY_OPTIONS.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <Label htmlFor="sellerName" className="text-sm font-medium text-black">
                    Seller Name
                  </Label>
                  <Input
                    id="sellerName"
                    {...register("sellerName")}
                    className="h-10 bg-white rounded-[5px] border-[0.5px] border-[#b4b4b4]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <Label htmlFor="tags" className="text-sm font-medium text-black">
                    Tags
                  </Label>
                  <div className="flex flex-wrap gap-1 p-2 min-h-[40px] bg-neutral-100 rounded-[5px] border-[0.5px] border-[#eaeaea]">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#b80821] text-white text-xs rounded-full"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="hover:bg-white/20 rounded-full"
                          aria-label={`Remove tag ${tag}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                    <input
                      id="tags"
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={handleTagKeyDown}
                      placeholder={tags.length === 0 ? "Type and press Enter" : ""}
                      className="flex-1 min-w-[100px] bg-transparent outline-none text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full rounded-[5px] border-[0.5px] border-solid border-[#b4b4b4] p-4">
              <div className="mb-3">
                <Label htmlFor="materialCare" className="block mb-2 text-sm font-medium text-black">
                  Material and Care
                </Label>
                <Controller
                  name="materialCare"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger
                        id="materialCare"
                        className="w-full h-10 bg-neutral-100 border-[#eaeaea] rounded-[5px] border-[0.5px]"
                      >
                        <SelectValue placeholder="Select Instructions" />
                      </SelectTrigger>
                      <SelectContent>
                        {MATERIAL_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div>
                <Label htmlFor="weight" className="block mb-2 text-sm font-medium text-black">
                  Product weight
                </Label>
                <div className="flex gap-2">
                  <Controller
                    name="weight"
                    control={control}
                    render={({ field }) => (
                      <Input
                        id="weight"
                        type="number"
                        min={0}
                        step={0.001}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                        className="flex-1 h-10 bg-white border-[#b4b4b4] rounded-[5px] border-[0.5px]"
                      />
                    )}
                  />
                  <Controller
                    name="weightUnit"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-[77px] h-10 bg-white border-[#b4b4b4] rounded-[5px] border-[0.5px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {WEIGHT_UNITS.map((unit) => (
                            <SelectItem key={unit} value={unit}>
                              {unit}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="w-full h-14 flex items-center bg-white rounded-lg border-[0.5px] border-solid border-[#b4b4b4] px-4">
              <div className="flex items-center justify-between w-full">
                <Label htmlFor="stockQuantity" className="text-sm font-medium text-black">
                  Stock Quantity
                </Label>
                <Controller
                  name="stockQuantity"
                  control={control}
                  render={({ field }) => (
                    <Input
                      id="stockQuantity"
                      type="number"
                      min={0}
                      value={field.value || ""}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      className="w-20 h-[28px] bg-neutral-100 rounded-[5px] border-[0.5px] border-neutral-200 text-center text-sm"
                    />
                  )}
                />
              </div>
            </div>
          </aside>
        </form>
      </main>
    </div>
  );
};
