import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),
    // function ({ addUtilities }) {
    //   addUtilities({
    //     ".scrollbar-hide": {
    //       /* Chrome, Edge, Safari */
    //       "::-webkit-scrollbar": { display: "none" },
    //       /* Firefox */
    //       "scrollbar-width": "none",
    //       /* IE 10+ */
    //       "-ms-overflow-style": "none",
    //     },
    //   });
    // },
  ],
})
