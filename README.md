# SnapNest - Full-Stack Image Gallery Application

A modern, full-stack image gallery application built with React, TypeScript, and Supabase. This project demonstrates the implementation of a complete photo management system with user authentication, cloud storage, and real-time updates, providing a robust foundation for personal or professional image galleries.

## 📸 Project Screenshots

### 1. Login Page

![Login Page](./screenshots/1-SnapNest-Login-Page.png)

### 2. Sign Up Page

![Sign Up Page](./screenshots/2-SnapNest-Sign-Up-Page.png)

### 3. Gallery Page

![Gallery Page](./screenshots/3-SnapNest-Gallery-Page.png)

### 4. Image Upload Form

![Gallery Page](./screenshots/4-SnapNest-Upload-Form.png)

### 5. Gallery Search

![Gallery Search](./screenshots/5-SnapNest-Gallery-Search.png)

### 6. 404 Page

![404 Page](./screenshots/6-SnapNest-404-Page.png)

## Features

- **User Authentication**: Secure login and signup system with email verification
- **Image Management**: Upload, view, and delete images with custom titles
- **Cloud Storage**: Supabase storage integration for reliable image hosting
- **User-Specific Galleries**: Each user has their own private image collection
- **Real-Time Search**: Instant filtering of images by title
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **State Management**: Efficient state handling with React Context API and useReducer
- **TypeScript**: Full type safety throughout the application
- **Modern UI**: Clean, dark theme with yellow accent colors

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Supabase Account** - [Sign up for free](https://supabase.com)

## Getting Started

### 1. Download the Repository

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project in [Supabase Dashboard](https://app.supabase.com)
2. Navigate to your project settings
3. Copy your project URL and anon key

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Set Up Database

In your Supabase dashboard:

1. Navigate to SQL Editor
2. Create the images table:

```sql
CREATE TABLE images_db (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Enable Row Level Security
ALTER TABLE images_db ENABLE ROW LEVEL SECURITY;

-- Create policy for users to see only their own images
CREATE POLICY "Users can view own images" ON images_db
  FOR ALL USING (auth.uid() = user_id);
```

### 6. Set Up Storage Bucket

1. Navigate to Storage in Supabase dashboard
2. Create a new bucket named `gallery-images-2`
3. Set it to public (or configure RLS policies as needed)

### 7. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
snapnest/
├── src/
│   ├── components/
│   │   ├── Auth.tsx              # Authentication form component
│   │   ├── ImageUploadForm.tsx   # Image upload interface
│   │   ├── ImagePreview.tsx      # Image preview component
│   │   └── Navigation.tsx        # Navigation bar with search
│   ├── context/
│   │   ├── GalleryContext.tsx    # Global state management
│   │   └── galleryReducers.ts    # Reducer functions
│   ├── layouts/
│   │   └── Layout.tsx            # Main layout wrapper
│   ├── pages/
│   │   ├── GalleryPage.tsx      # Main gallery view
│   │   └── NotFoundPage.tsx     # 404 page
│   ├── supabase/
│   │   └── supabase.ts          # Supabase client configuration
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles and Tailwind imports
├── .env                        # Environment variables (create this)
├── .gitignore                  # Git ignore file
├── package.json               # Project configuration and dependencies
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts            # Vite bundler configuration
```

## Core Components

### Authentication System

The authentication flow includes:

- Email/password signup with verification
- Secure login with session management
- Automatic session persistence
- Protected routes based on auth status

### Image Upload Process

1. User selects an image file
2. Provides a title for the image
3. File is uploaded to Supabase Storage
4. Metadata is saved to PostgreSQL database
5. Gallery updates automatically

### State Management

The application uses Context API with useReducer for:

- Global gallery state
- Form visibility toggles
- Image CRUD operations
- Search query management

## API Operations

### Upload Image

```typescript
async function uploadImage() {
  // 1. Upload to Supabase Storage
  const { error: uploadError } = await supabase.storage
    .from("gallery-images-2")
    .upload(fileName, file);

  // 2. Get public URL
  const {
    data: { publicUrl },
  } = supabase.storage.from("gallery-images-2").getPublicUrl(fileName);

  // 3. Save metadata to database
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
}
```

### Fetch User Images

```typescript
async function fetchImages() {
  const { data, error } = await supabase
    .from("images-db")
    .select("*")
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false });
}
```

### Delete Image

```typescript
async function deleteImage(id: number, imageUrl: string) {
  // 1. Delete from storage
  const { error: storageError } = await supabase.storage
    .from("gallery-images-2")
    .remove([fileName]);

  // 2. Delete from database
  const { error: dbError } = await supabase
    .from("images-db")
    .delete()
    .eq("id", id);
}
```

## Technologies Used

- **React 19**: Latest React features including improved performance
- **TypeScript**: Type-safe development experience
- **Vite**: Lightning-fast build tool and dev server
- **Supabase**: Backend-as-a-Service for auth, database, and storage
- **Tailwind CSS 4**: Utility-first CSS framework
- **React Router v7**: Client-side routing
- **Lucide React**: Modern icon library
- **Context API**: Built-in React state management

## Scripts

- `npm run dev`: Start development server with hot reload
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint for code quality

## Environment Configuration

Required environment variables:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## License

This project is licensed under the MIT License.

---

Happy Coding and Learning! 😊
