import { cn } from "@philipplentzen/ui/lib";
import Image, { type StaticImageData } from "next/image";

type DeviceMockupProps = {
  screenshot?: StaticImageData;
  sizes: string;
  className?: string;
};

export const DeviceMockup = ({
  screenshot,
  sizes,
  className,
}: DeviceMockupProps) => (
  <div className={cn("relative aspect-[1.26] overflow-hidden", className)}>
    <Image
      src={"/images/your-new-website.png"}
      alt={""}
      width={294}
      height={280}
      className={"absolute w-full"}
    />
    {screenshot && (
      <Image
        alt={""}
        src={screenshot}
        sizes={sizes}
        className={
          "absolute top-[10%] left-[22.5%] h-[45%] w-[48%] rounded object-cover object-top"
        }
      />
    )}
  </div>
);
