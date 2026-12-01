GARDROBE REACT + VITE SETUP

1. Create a Vite React project:
   npm create vite@latest gardrobe -- --template react
2. Open the folder:
   cd gardrobe
3. Install packages:
   npm install
   npm install lucide-react aos
4. Copy the supplied index.html into the project root.
5. Copy the supplied src folder into your project, replacing its src folder.
6. Create a public folder in the project root and copy your image files into it:
   public/knitwear.jpeg
   public/picture1.jpeg through public/picture8.jpeg
   public/footpic1.jpeg through public/footpic3.jpeg
7. Start:
   npm run dev

The page uses the same Tailwind browser CDN approach as the supplied HTML.
The cart summary is a basic alert, not a checkout or payment system.
Keep the image filenames exactly as written because the React components reference them.

