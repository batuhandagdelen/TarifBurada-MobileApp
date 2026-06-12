import { Image } from "expo-image";
import { cssInterop } from "nativewind";

cssInterop(Image, { className: "style" });

export const CachedImage = ({ uri, ...props }) => {
  return (
    <Image
      source={{ uri }}
      cachePolicy="memory-disk"
      transition={300}
      {...props}
    />
  );
};
