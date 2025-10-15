interface ImagePreviewProps {
  path: string | null;
}

export default function ImagePreview({ path }: ImagePreviewProps) {
  return (
    path && (
      <figure>
        <img
          src={path}
          alt="Animal Image Preview"
          className="size-80 rounded-sm object-cover"
        />
      </figure>
    )
  );
}
