import { useMemo } from "react";
import ImageUploadForm from "../components/ImageUploadForm";
import { Plus, Trash2, X } from "lucide-react";
import { useGallery } from "../context/GalleryContext";

// const myPhotos = [
//   "https://cdn.pixabay.com/photo/2023/12/11/12/51/lynx-8443540_1280.jpg",
//   "https://cdn.pixabay.com/photo/2016/11/23/13/22/adorable-1852815_1280.jpg",
//   "https://cdn.pixabay.com/photo/2016/11/20/11/09/winter-1842508_1280.jpg",
//   "https://cdn.pixabay.com/photo/2016/11/29/04/53/penguin-1867414_1280.jpg",
//   "https://cdn.pixabay.com/photo/2024/12/31/01/02/costa-rica-9301364_1280.jpg",
//   "https://cdn.pixabay.com/photo/2020/05/04/14/14/cat-5129332_1280.jpg",
//   "https://cdn.pixabay.com/photo/2023/08/08/12/02/lama-8177178_1280.jpg",
//   "https://cdn.pixabay.com/photo/2023/07/26/14/35/rottweiler-8151358_1280.jpg",
//   "https://cdn.pixabay.com/photo/2023/08/19/08/46/ai-generated-8200081_1280.jpg",
//   "https://cdn.pixabay.com/photo/2020/07/21/12/59/raven-5426192_1280.jpg",
//   "https://cdn.pixabay.com/photo/2017/01/12/18/10/dog-1975286_1280.jpg",
//   "https://cdn.pixabay.com/photo/2022/11/02/04/49/meerkat-7563989_1280.jpg",
// ];

export default function GalleryPage() {
  // const [imageUploadFormVisible, setImageUploadFormVisible] = useState(false);
  // const [inputs, setInputs] = useState<Inputs>({
  //   title: null,
  //   file: null,
  //   path: null,
  // });
  // const [items, setItems] = useState(myPhotos);
  // const [count, setCount] = useState("");
  // useEffect(() => {
  //   setCount(
  //     `${state.items.length} Image${state.items.length > 1 ? "s" : ""} Uploaded`
  //   );
  // }, [state.items]);

  const { state, dispatch, uploadImage, deleteImage, filteredItems } =
    useGallery();

  const count = useMemo(() => {
    const itemCount = state.searchQuery
      ? filteredItems.length
      : state.items.length;

    const totalCount = state.items.length;

    if (state.searchQuery) {
      return `${itemCount} of ${totalCount} Image${
        itemCount !== 1 ? "s" : ""
      } Found`;
    }

    return `${totalCount} Image${totalCount !== 1 ? "s" : ""} Uploaded`;
  }, [state.items.length, filteredItems.length, state.searchQuery]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.name === "file" && e.target.files?.[0]) {
      dispatch({
        type: "UPDATE_INPUTS",
        payload: {
          file: e.target.files[0],
          path: URL.createObjectURL(e.target.files[0]),
        },
      });
    } else {
      dispatch({
        type: "UPDATE_INPUTS",
        payload: { title: e.target.value },
      });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    await uploadImage();
  }

  async function handleDelete(id: number, imageUrl: string) {
    if (confirm("Are you sure you want to delete this image?")) {
      await deleteImage(id, imageUrl);
    }
  }

  return (
    <section className="flex flex-col gap-12">
      <div className="flex flex-col items-center gap-4">
        <button
          onClick={() => {
            dispatch({ type: "TOGGLE_FORM" });
          }}
          className="bg-yellow-500 text-zinc-900 rounded-sm px-4 py-3 cursor-pointer flex gap-2 font-bold self-end"
        >
          {state.imageUploadFormVisible ? (
            <>
              <X /> Close Form
            </>
          ) : (
            <>
              <Plus /> Upload Image
            </>
          )}
        </button>
        <ImageUploadForm
          isVisible={state.imageUploadFormVisible}
          inputs={state.inputs}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
      </div>

      <p className="text-right underline underline-offset-4">{count}</p>

      {state.searchQuery && filteredItems.length === 0 && (
        <div className="text-center py-8">
          <p className="text-yellow-500 text-lg">
            No images found matching "{state.searchQuery}"
          </p>
          <button
            onClick={() => dispatch({ type: "SET_SEARCH_QUERY", payload: "" })}
            className="mt-4 text-yellow-500 underline hover:text-yellow-400 cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filteredItems.map((photo) => (
          <figure key={photo.id} className="relative group">
            <img
              src={photo.image_url}
              alt="Animal Gallery"
              className="rounded-sm size-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                className="bg-yellow-500 text-white p-2 rounded-full hover:bg-yellow-600 transition-colors cursor-pointer"
                onClick={() => handleDelete(photo.id, photo.image_url)}
                title="Delete Image"
              >
                <Trash2 />
              </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
              <p className="text-white text-sm truncate">{photo.title}</p>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
