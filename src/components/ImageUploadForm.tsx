import { ImageUp } from "lucide-react";
import type { ImageUplaodFormProps } from "../types";
import ImagePreview from "./ImagePreview";
import { useMemo } from "react";

export default function ImageUploadForm({
  isVisible,
  inputs,
  handleChange,
  handleSubmit,
}: ImageUplaodFormProps) {
  const isDisabled = useMemo(() => {
    return !!Object.values(inputs).some((input) => !input);
  }, [inputs]);

  return (
    isVisible && (
      <div className="flex flex-col md:flex-row md:gap-8">
        <ImagePreview {...inputs} />

        <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
          <p className="text-2xl font-bold ">Upload Image</p>
          <input
            type="text"
            name="title"
            placeholder="Image Title"
            className="bg-yellow-500 px-4 py-2 rounded-sm outline-none text-zinc-900"
            onChange={handleChange}
          />
          <input
            type="file"
            name="file"
            className="bg-yellow-500 px-4 py-2 outline-none cursor-pointer rounded-sm text-zinc-900 file:mr-12 file:py-2 file:px-4 file:rounded-sm file:border file:font-semibold file:cursor-pointer
    file:border-zinc-900 file:text-zinc-900"
            onChange={handleChange}
          />
          <button
            type="submit"
            className="border rounded-sm px-3 py-2 cursor-pointer flex gap-2 justify-center disabled:bg-zinc-700 disabled:cursor-not-allowed disabled:border-none"
            disabled={isDisabled}
          >
            <ImageUp /> Upload
          </button>
        </form>
      </div>
    )
  );
}
