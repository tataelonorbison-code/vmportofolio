# Build-VMM Portfolio Website

This is a professional construction portfolio website inspired by "Integrated Building Solutions" (VMM).

## How to use this project

### 1. Run the website locally
1.  Navigate to the `build-vmm-portfolio` folder.
2.  Run `npm install` (if you haven't already).
3.  Run `npm run dev`.
4.  Open the link provided in your terminal (usually `http://localhost:5173`).

### 2. How to add your own work (Photos & Videos)
All project data is stored in `src/data/projects.json`. To add a new project:

1.  **Add Images/Videos:**
    - Place your images or videos in the `public/assets/projects/` folder.
    - You can also use external links (like from Unsplash, Imgur, or YouTube/Vimeo direct links).

2.  **Update `src/data/projects.json`:**
    Add a new object to the `projects` array like this:
    ```json
    {
      "id": "5",
      "title": "My New Project Name",
      "category": "Residential",
      "description": "Short summary for the grid view.",
      "longDescription": "Detailed description that appears in the popup modal.",
      "thumbnail": "/assets/projects/my-thumb.jpg",
      "images": [
        "/assets/projects/image1.jpg",
        "/assets/projects/image2.jpg"
      ],
      "video": "/assets/projects/project-walkthrough.mp4"
    }
    ```

3.  **Categories:**
    The website automatically creates filters based on the `category` field. You can use any category (e.g., "Bank", "Hospital", "Skyscraper").

### 3. Customizing the Brand
- **Logo Name:** Open `src/components/Navbar.tsx` and change `BUILD-VMM` to your company name.
- **Colors:** Open `src/index.css` and change the `--accent` variable to your preferred color (e.g., `#007bff` for blue).
- **Contact Info:** Update `src/components/Contact.tsx` with your real phone number and email.

## Tech Stack
- React + TypeScript
- Vite
- Framer Motion (Animations)
- Lucide-React (Icons)
- Vanilla CSS
