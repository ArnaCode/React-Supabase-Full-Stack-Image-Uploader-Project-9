import type { User } from "@supabase/supabase-js";

export interface GalleryItem {
  id: number;
  image_url: string;
  title: string;
}

export interface Inputs {
  title: string | null;
  file: File | null;
  path: string | null;
}

export interface ImageUplaodFormProps {
  isVisible: boolean;
  inputs: Inputs;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export interface State {
  items: GalleryItem[];
  imageUploadFormVisible: boolean;
  inputs: Inputs;
  searchQuery: string;
}

export type Action =
  | { type: "ADD_ITEM"; payload: GalleryItem }
  | { type: "TOGGLE_FORM" }
  | { type: "UPDATE_INPUTS"; payload: Partial<Inputs> }
  | { type: "RESET_INPUTS" }
  | { type: "SET_ITEMS"; payload: GalleryItem[] }
  | { type: "DELETE_ITEM"; payload: number }
  | { type: "SET_SEARCH_QUERY"; payload: string };

export interface GalleryContextType {
  state: State;
  dispatch: React.Dispatch<Action>;
  uploadImage: () => Promise<void>;
  deleteImage: (id: number, imageUrl: string) => Promise<void>;
  filteredItems: GalleryItem[];
}

export interface GalleryProviderProps {
  children: React.ReactNode;
}

export interface LayoutProps {
  user: User;
}
