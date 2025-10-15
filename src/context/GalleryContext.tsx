import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import type {
  GalleryContextType,
  GalleryItem,
  GalleryProviderProps,
  State,
} from "../types";
import { galleryReducer } from "./galleryReducers";
import { supabase } from "../supabase/supabase";

const GalleryContext = createContext<GalleryContextType | null>(null);

const initialState: State = {
  items: [],
  imageUploadFormVisible: false,
  inputs: {
    title: null,
    file: null,
    path: null,
  },
  searchQuery: "",
};

export function GalleryProvider({ children }: GalleryProviderProps) {
  const [state, dispatch] = useReducer(galleryReducer, initialState);

  const filteredItems = useMemo(() => {
    if (!state.searchQuery) {
      return state.items;
    }

    return state.items.filter((item) =>
      item.title.toLowerCase().includes(state.searchQuery.toLowerCase().trim())
    );
  }, [state.items, state.searchQuery]);

  useEffect(() => {
    fetchImages();
  }, []);

  async function fetchImages() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { data, error } = await supabase
      .from("images-db")
      .select("*")
      .eq("user_id", user?.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching images", error);
      return;
    }

    if (data && data.length > 0) {
      // const imagesUrls = data.map((photo) => photo.image_url);
      const galleryItems: GalleryItem[] = data.map((photo) => ({
        id: photo.id,
        image_url: photo.image_url,
        title: photo.title,
      }));

      dispatch({
        type: "SET_ITEMS",
        payload: galleryItems,
      });
    }

    console.log("Fetched Images:", data);
  }

  async function uploadImage() {
    const { inputs } = state;

    if (!inputs.file || !inputs.title) {
      console.log("Missing file or title");
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      console.error("No user logged in");
      return;
    }

    // Step 1: Upload image file to Supabase Storage
    const fileName = `${Date.now()}-${inputs.file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("gallery-images-2")
      .upload(fileName, inputs.file);

    if (uploadError) {
      console.error("Error uploading images", uploadError);
      return;
    }

    // Step 2: Get Public URL - Table
    const {
      data: { publicUrl },
    } = supabase.storage.from("gallery-images-2").getPublicUrl(fileName);

    // Step 3: Store Metadata to Table - DB
    const { data, error } = await supabase
      .from("images-db")
      .insert([
        {
          title: inputs.title,
          image_url: publicUrl,
          user_id: user.id,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Error saving to database", error);
      return;
    }

    if (data) {
      const newItem: GalleryItem = {
        id: data.id,
        image_url: data.image_url,
        title: data.title,
      };

      // Step 4: Update local state
      dispatch({
        type: "ADD_ITEM",
        payload: newItem,
      });
    }

    console.log("Successfully uploaded:", data);
  }

  async function deleteImage(id: number, imageUrl: string) {
    // Step 1: Extracting file name
    const fileName = imageUrl.split("gallery-images-2/").pop();

    if (!fileName) {
      console.error("could not extract fielname from url");
      return;
    }

    // Step 2: deleting from storage
    const { error: storageError } = await supabase.storage
      .from("gallery-images-2")
      .remove([fileName]);

    if (storageError) {
      console.error("Error deleting from storage:", storageError);
    }

    // Step 3: Deleting from db
    const { error: dbError } = await supabase
      .from("images-db")
      .delete()
      .eq("id", id);

    if (dbError) {
      console.error("Error deleting from db:", dbError);
      return;
    }

    // Step 4: Update local state
    dispatch({
      type: "DELETE_ITEM",
      payload: id,
    });
  }

  return (
    <GalleryContext.Provider
      value={{ state, dispatch, uploadImage, deleteImage, filteredItems }}
    >
      {children}
    </GalleryContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useGallery() {
  const context = useContext(GalleryContext);

  if (!context) {
    throw new Error("useGallery must be used within GalleryProvider");
  }

  return context;
}
