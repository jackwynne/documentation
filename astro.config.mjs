import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://documentation-zeta-nine.vercel.app",

  integrations: [
    starlight({
      title: "Docs",
      disable404Route: true,
      editLink: {
        baseUrl: "https://github.com/jackwynne/documentation/edit/main/",
      },
      lastUpdated: true,
      social: [
        { icon: 'github', label: 'GitHub', href: "https://github.com/jackwynne/documentation"},
      ],
      sidebar: [
        {
          label: "Microsoft Fabric",
          items: [
            {
              label: "Power BI",
              items: [
                {
                  autogenerate: {
                    directory: "fabric/power-bi",
                  },
                },
              ],
            },
            {
              label: "Notebooks",
              items: [
                {
                  autogenerate: {
                    directory: "fabric/notebooks",
                  },
                },
              ],
            },
          ],
        },
        {
          label: "Azure",
          items: [
            {
              autogenerate: {
                directory: "azure",
              },
            },
          ],
        },
        {
          label: "Windows",
          items: [
            {
              autogenerate: {
                directory: "windows",
              },
            },
          ],
        },
        {
          label: "Captures",
          items: [
            {
              autogenerate: {
                directory: "captures",
              },
            },
          ],
        },
      ],

      customCss: [
        // Path to your Tailwind base styles:
        './src/styles/global.css',
      ],
      components: {
        Head: './src/components/Head.astro',
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
