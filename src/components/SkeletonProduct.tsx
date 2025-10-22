import { Skeleton } from "@mui/material";

 export default function SkeletonProduct() {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col">
    {/* Image Skeleton */}
    <Skeleton variant="rectangular" width="100%" height={192} />

    {/* Content Skeleton */}
    <div className="p-4 flex-1 flex flex-col">
      {/* Title */}
      <Skeleton variant="text" width="80%" height={28} sx={{ marginBottom: 1 }} />

      {/* Description */}
      <Skeleton variant="text" width="100%" height={20} />
      <Skeleton variant="text" width="90%" height={20} sx={{ marginBottom: 2 }} />

      {/* Price and Button */}
      <div className="flex items-center justify-between mt-auto">
        <Skeleton variant="text" width={80} height={32} />
        <Skeleton variant="rectangular" width={100} height={40} sx={{ borderRadius: 2 }} />
      </div>
    </div>
  </div>
  );
}
