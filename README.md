// ini aplikasi front end yang menggunakan react dan redux

instalasi vite
npm init vite .
npm install
npm run dev

instalasi tailwind v3
1.npm install -D tailwindcss@^3.4.3
2.npx tailwindcss init -p 3. copi code dibawah ke file tailwind.config.js
export default {
content: [
"./index.html",
"./src/**/*.{js,ts,jsx,tsx}"
],
theme: {
extend: {},
},
plugins: [],
}
4.menambah tailwind directive ke css file css (index.css)
@tailwind base;
@tailwind components;
@tailwind utilities;

5.  hapus app.css (karena tidak digunakan)

6.  npm run dev
7.  jangan lupa instaall tailwind css intellisense tailwindfold
8.  install shadcn ui

    - buat file jsconfig.json copi & paste code dari shadcn ui
      {
      "compilerOptions": {
      "baseUrl": ".",
      "paths": {
      "@/_": ["src/_"]
      }
      },
      "include": ["src"]
      }

    -
    - npm i -D @types/node
    - copi script dan paste di vite.config.js

            import path from "path"
            import react from "@vitejs/plugin-react"
            import { defineConfig } from "vite"

            // https://vite.dev/config/
            export default defineConfig({
            plugins: [react()],
            resolve: {
                alias: {
                "@": path.resolve(__dirname, "./src"),
                },
            },
            })

    - run npx shadcn@latest init

9.  bagian hader -> npm install react-icons , npx shadcn@latest add separator

//npm install -D tailwindcss postcss autoprefixer
//npx tailwindcss init
//npx tailwindcss init -p

// npm install react-router-dom
// npx shadcn@latest add card input label

// menggunakan react-hook-form
npm install react-hook-form
npm install zod @hookform/resolvers
npx shadcn@latest add form

// install json
// npm install -g json-server
// npx json-server -p 2000 db/db.json
// npm install axios
// npx shadcn@latest add skeleton
// npx shadcn@latest add table
// npx shadcn@latest add pagination
// npm install redux react-redux
// npm install use-debounce
// npm install date-fns
