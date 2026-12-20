(()=>{
'use strict';
const icons=[
 {
  "key": "ghost",
  "tr": "Hayalet",
  "en": "Ghost",
  "group": 1,
  "on": "<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" x=\"0px\" y=\"0px\" width=\"256\" height=\"256\"\n    viewBox=\"0 0 256 256\">\n    <g>\n        <path fill=\"#000000\" stroke=\"#000000\" stroke-width=\"15\" stroke-linejoin=\"round\"\n            d=\"M120.3,10.5c-28.4,2-54.9,16-73.1,38.7c-11.8,14.7-19.3,31.7-23.3,52.4c-1.2,6.3-1.2,7.1-1.4,74.6l-0.2,68.3l1.4,0.9c1.2,0.8,1.5,0.8,2.9,0.1c0.8-0.4,6.7-6.1,13.1-12.5c6.4-6.5,12.4-12,13.4-12.5c2.1-0.9,6.1-1,8.3-0.2c0.8,0.3,6.8,5.8,13.2,12.1c7.1,7,12.5,11.9,13.7,12.4c2.5,1,6.5,1,9.1-0.1c1.3-0.5,6.3-5,13.6-12.4c6.4-6.3,12.3-11.8,13.1-12.1c2-0.8,6-0.8,7.9,0c0.8,0.3,6.8,5.7,13.2,12.1c7.2,7.2,12.4,11.9,13.6,12.4c2.6,1,6.5,1,9.1,0c1.3-0.6,6.4-5.2,13.6-12.4c6.4-6.3,12.4-11.8,13.2-12.1c2.2-0.8,6.2-0.8,8.3,0.2c1,0.4,7,6,13.4,12.5c6.4,6.4,12.3,12,13.1,12.5c1.4,0.8,1.7,0.8,2.9-0.1l1.3-0.8v-65.4c0-55.7-0.1-66.3-0.8-71.9c-3.4-25.9-13.6-47.9-30.3-65.2c-15.5-16-33.8-26-55.8-30.2c-3.6-0.7-19.2-2.1-20.1-1.8C126.5,10,123.7,10.3,120.3,10.5z M91.4,88.5c10.6,2.3,19.2,10.8,21.8,21.4c1,4.4,1,8.1,0,12.5c-2.8,11.5-12,19.9-23.9,21.6c-13.5,1.9-27.3-7.3-30.8-20.6c-1-3.6-1-10.8,0-14.5c2.4-9.2,9.4-16.6,18.1-19.5C82.4,87.6,85.8,87.4,91.4,88.5z M179.3,89.4c8.7,3,14.7,9,17.8,17.6c1.5,4.3,1.8,11.8,0.6,16.4c-3.3,12.3-14.4,20.8-27.1,20.8c-13.5-0.1-24.5-8.7-27.6-21.7c-4.3-18.1,10.4-35.6,29-34.4C174.2,88.1,177.5,88.8,179.3,89.4z\" />\n    </g>\n</svg>",
  "off": "<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" x=\"0px\" y=\"0px\" width=\"256\" height=\"256\"\n    viewBox=\"0 0 256 256\">\n    <g>\n        <path fill=\"none\" stroke=\"#000000\" stroke-width=\"15\" stroke-linejoin=\"round\"\n            d=\"M120.3,10.5c-28.4,2-54.9,16-73.1,38.7c-11.8,14.7-19.3,31.7-23.3,52.4c-1.2,6.3-1.2,7.1-1.4,74.6l-0.2,68.3l1.4,0.9c1.2,0.8,1.5,0.8,2.9,0.1c0.8-0.4,6.7-6.1,13.1-12.5c6.4-6.5,12.4-12,13.4-12.5c2.1-0.9,6.1-1,8.3-0.2c0.8,0.3,6.8,5.8,13.2,12.1c7.1,7,12.5,11.9,13.7,12.4c2.5,1,6.5,1,9.1-0.1c1.3-0.5,6.3-5,13.6-12.4c6.4-6.3,12.3-11.8,13.1-12.1c2-0.8,6-0.8,7.9,0c0.8,0.3,6.8,5.7,13.2,12.1c7.2,7.2,12.4,11.9,13.6,12.4c2.6,1,6.5,1,9.1,0c1.3-0.6,6.4-5.2,13.6-12.4c6.4-6.3,12.4-11.8,13.2-12.1c2.2-0.8,6.2-0.8,8.3,0.2c1,0.4,7,6,13.4,12.5c6.4,6.4,12.3,12,13.1,12.5c1.4,0.8,1.7,0.8,2.9-0.1l1.3-0.8v-65.4c0-55.7-0.1-66.3-0.8-71.9c-3.4-25.9-13.6-47.9-30.3-65.2c-15.5-16-33.8-26-55.8-30.2c-3.6-0.7-19.2-2.1-20.1-1.8C126.5,10,123.7,10.3,120.3,10.5z M91.4,88.5c10.6,2.3,19.2,10.8,21.8,21.4c1,4.4,1,8.1,0,12.5c-2.8,11.5-12,19.9-23.9,21.6c-13.5,1.9-27.3-7.3-30.8-20.6c-1-3.6-1-10.8,0-14.5c2.4-9.2,9.4-16.6,18.1-19.5C82.4,87.6,85.8,87.4,91.4,88.5z M179.3,89.4c8.7,3,14.7,9,17.8,17.6c1.5,4.3,1.8,11.8,0.6,16.4c-3.3,12.3-14.4,20.8-27.1,20.8c-13.5-0.1-24.5-8.7-27.6-21.7c-4.3-18.1,10.4-35.6,29-34.4C174.2,88.1,177.5,88.8,179.3,89.4z\" />\n    </g>\n</svg>"
 },
 {
  "key": "library",
  "tr": "Kütüphane",
  "en": "Library",
  "group": 1,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M5.1 2.3h3.0999999999999996a2.8 2.8 0 0 1 2.8 2.8v3.0999999999999996a2.8 2.8 0 0 1 -2.8 2.8h-3.0999999999999996a2.8 2.8 0 0 1 -2.8 -2.8v-3.0999999999999996a2.8 2.8 0 0 1 2.8 -2.8ZM5.1 13h3.0999999999999996a2.8 2.8 0 0 1 2.8 2.8v3.0999999999999996a2.8 2.8 0 0 1 -2.8 2.8h-3.0999999999999996a2.8 2.8 0 0 1 -2.8 -2.8v-3.0999999999999996a2.8 2.8 0 0 1 2.8 -2.8ZM15.8 2.3h3.0999999999999996a2.8 2.8 0 0 1 2.8 2.8v3.0999999999999996a2.8 2.8 0 0 1 -2.8 2.8h-3.0999999999999996a2.8 2.8 0 0 1 -2.8 -2.8v-3.0999999999999996a2.8 2.8 0 0 1 2.8 -2.8ZM15.8 13h3.0999999999999996a2.8 2.8 0 0 1 2.8 2.8v3.0999999999999996a2.8 2.8 0 0 1 -2.8 2.8h-3.0999999999999996a2.8 2.8 0 0 1 -2.8 -2.8v-3.0999999999999996a2.8 2.8 0 0 1 2.8 -2.8Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M5.4 3h2.7a2.4 2.4 0 0 1 2.4 2.4v2.7a2.4 2.4 0 0 1 -2.4 2.4h-2.7a2.4 2.4 0 0 1 -2.4 -2.4v-2.7a2.4 2.4 0 0 1 2.4 -2.4ZM5.4 13.5h2.7a2.4 2.4 0 0 1 2.4 2.4v2.7a2.4 2.4 0 0 1 -2.4 2.4h-2.7a2.4 2.4 0 0 1 -2.4 -2.4v-2.7a2.4 2.4 0 0 1 2.4 -2.4ZM15.9 3h2.7a2.4 2.4 0 0 1 2.4 2.4v2.7a2.4 2.4 0 0 1 -2.4 2.4h-2.7a2.4 2.4 0 0 1 -2.4 -2.4v-2.7a2.4 2.4 0 0 1 2.4 -2.4ZM15.9 13.5h2.7a2.4 2.4 0 0 1 2.4 2.4v2.7a2.4 2.4 0 0 1 -2.4 2.4h-2.7a2.4 2.4 0 0 1 -2.4 -2.4v-2.7a2.4 2.4 0 0 1 2.4 -2.4Z\"/></svg>"
 },
 {
  "key": "tasks",
  "tr": "Görevler",
  "en": "Tasks",
  "group": 1,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7.75 2.25h8.5a5.75 5.75 0 0 1 5.75 5.75v8a5.75 5.75 0 0 1 -5.75 5.75h-8.5a5.75 5.75 0 0 1 -5.75 -5.75v-8a5.75 5.75 0 0 1 5.75 -5.75ZM6 8.9q-.8-.85.4-1.4.5-.2.95.3l.85.9 1.7-2q.8-.9 1.45.15.25.5-.2 1l-2.25 2.65q-.65.65-1.3 0ZM13.52 7.7h3.66a0.82 0.82 0 0 1 0.82 0.82v0.010000000000000009a0.82 0.82 0 0 1 -0.82 0.82h-3.66a0.82 0.82 0 0 1 -0.82 -0.82v-0.010000000000000009a0.82 0.82 0 0 1 0.82 -0.82ZM6 15.600000000000001q-.8-.85.4-1.4.5-.2.95.3l.85.9 1.7-2q.8-.9 1.45.15.25.5-.2 1l-2.25 2.65q-.65.65-1.3 0ZM13.52 14.4h3.66a0.82 0.82 0 0 1 0.82 0.82v0.010000000000000009a0.82 0.82 0 0 1 -0.82 0.82h-3.66a0.82 0.82 0 0 1 -0.82 -0.82v-0.010000000000000009a0.82 0.82 0 0 1 0.82 -0.82Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7.75 3h8.5a5 5 0 0 1 5 5v8a5 5 0 0 1 -5 5h-8.5a5 5 0 0 1 -5 -5v-8a5 5 0 0 1 5 -5ZM7 8.3l1.25 1.3 2.3-2.6M13.5 8.5h3.7M7 15l1.25 1.3 2.3-2.6M13.5 15.2h3.7\"/></svg>"
 },
 {
  "key": "plugins",
  "tr": "Eklentiler",
  "en": "Plugins",
  "group": 1,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" d=\"M7 3.55A9.8 9.8 0 1 1 2.25 11Q2.65 6 5.5 6.15Q6.7 6.1 8 7.5M11 14.4 13.8 17.2M14.5 10.9 17.3 13.7\"/><path stroke=\"none\" fill=\"#000\" d=\"M7.9 7.4Q11.1 4.2 14.5 7.4L15.8 8.7Q16.4 9.3 15.8 9.9L10 15.7Q9.4 16.3 8.8 15.7L7.5 14.4Q4.2 11.1 7.9 7.4Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7 3.55A9.8 9.8 0 1 1 2.25 11Q2.65 6 5.5 6.15Q6.7 6.1 8 7.5M11 14.4 13.8 17.2M14.5 10.9 17.3 13.7M7.9 7.4Q11.1 4.2 14.5 7.4L15.8 8.7Q16.4 9.3 15.8 9.9L10 15.7Q9.4 16.3 8.8 15.7L7.5 14.4Q4.2 11.1 7.9 7.4Z\"/></svg>"
 },
 {
  "key": "space",
  "tr": "Alan",
  "en": "Space",
  "group": 1,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M10 3Q12 2 14 3L19.4 6Q21 7 21 9V15Q21 17 19.4 18L14 21Q12 22 10 21L4.6 18Q3 17 3 15V9Q3 7 4.6 6ZM4.2 8.8Q3.6 7.2 5 7.5L12 11.3 19 7.5Q20.4 7.2 19.8 8.8L12.8 12.7V19Q12 20.7 11.2 19V12.7Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M10 3Q12 2 14 3L19.4 6Q21 7 21 9V15Q21 17 19.4 18L14 21Q12 22 10 21L4.6 18Q3 17 3 15V9Q3 7 4.6 6ZM3.6 7.2 12 12l8.4-4.8M12 12v9.4\"/></svg>"
 },
 {
  "key": "create",
  "tr": "Oluştur",
  "en": "Create",
  "group": 1,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" d=\"M6.5 15H5Q2.5 15 2.5 12.5V5Q2.5 2.5 5 2.5H13Q15.5 2.5 15.5 5V6.5\"/><path stroke=\"none\" fill=\"#000\" d=\"M10.3 6.3h7.9a4 4 0 0 1 4 4v7.9a4 4 0 0 1 -4 4h-7.9a4 4 0 0 1 -4 -4v-7.9a4 4 0 0 1 4 -4ZM14 10Q15 9 16 10V13H19Q20 14 19 15H16V18Q15 19 14 18V15H11Q10 14 11 13H14Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6.5 15H5Q2.5 15 2.5 12.5V5Q2.5 2.5 5 2.5H13Q15.5 2.5 15.5 5V6.5M10.3 7h7.9a3.3 3.3 0 0 1 3.3 3.3v7.9a3.3 3.3 0 0 1 -3.3 3.3h-7.9a3.3 3.3 0 0 1 -3.3 -3.3v-7.9a3.3 3.3 0 0 1 3.3 -3.3ZM14.25 10.5V18M10.5 14.25H18\"/></svg>"
 },
 {
  "key": "news",
  "tr": "Haber",
  "en": "News",
  "group": 1,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 20.5Q2.5 20.5 2.5 17V7Q2.5 3.5 6 3.5H14Q17.5 3.5 17.5 7V18.5Q17.5 20.5 19.5 20.5ZM6.3 6.8h7.200000000000001a0.8 0.8 0 0 1 0.8 0.8v0.09999999999999987a0.8 0.8 0 0 1 -0.8 0.8h-7.200000000000001a0.8 0.8 0 0 1 -0.8 -0.8v-0.09999999999999987a0.8 0.8 0 0 1 0.8 -0.8ZM6.3 11h7.200000000000001a0.8 0.8 0 0 1 0.8 0.8v0.09999999999999987a0.8 0.8 0 0 1 -0.8 0.8h-7.200000000000001a0.8 0.8 0 0 1 -0.8 -0.8v-0.09999999999999987a0.8 0.8 0 0 1 0.8 -0.8ZM6.3 15.2h4.4a0.8 0.8 0 0 1 0.8 0.8v0.09999999999999987a0.8 0.8 0 0 1 -0.8 0.8h-4.4a0.8 0.8 0 0 1 -0.8 -0.8v-0.09999999999999987a0.8 0.8 0 0 1 0.8 -0.8ZM19 9Q20.6 7 22 9V18Q22 20 20.5 20Q19 20 19 18Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 20.5Q2.5 20.5 2.5 17V7Q2.5 3.5 6 3.5H14Q17.5 3.5 17.5 7V18.5Q17.5 20.5 19.5 20.5ZM19.5 20.5Q21.5 20.5 21.5 18.5V9.5M6.5 7.6h7M6.5 11.8h7M6.5 16H11\"/></svg>"
 },
 {
  "key": "axon",
  "tr": "Sol panel",
  "en": "Sidebar",
  "group": 1,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7.75 2.25h8.5a5.75 5.75 0 0 1 5.75 5.75v8a5.75 5.75 0 0 1 -5.75 5.75h-8.5a5.75 5.75 0 0 1 -5.75 -5.75v-8a5.75 5.75 0 0 1 5.75 -5.75ZM13 4h3.1999999999999993a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-3.1999999999999993a4 4 0 0 1 -4 -4v-8a4 4 0 0 1 4 -4ZM15.4 8.3Q17 7.7 16.8 9.5L14.3 12 16.8 14.5Q17 16.3 15.4 15.7L12.3 12.7Q11.6 12 12.3 11.3Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7.75 2.25h8.5a5.75 5.75 0 0 1 5.75 5.75v8a5.75 5.75 0 0 1 -5.75 5.75h-8.5a5.75 5.75 0 0 1 -5.75 -5.75v-8a5.75 5.75 0 0 1 5.75 -5.75ZM5.5 4h0.10000000000000009a1.7 1.7 0 0 1 1.7 1.7v12.6a1.7 1.7 0 0 1 -1.7 1.7h-0.10000000000000009a1.7 1.7 0 0 1 -1.7 -1.7v-12.6a1.7 1.7 0 0 1 1.7 -1.7ZM13 4h3.1999999999999993a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-3.1999999999999993a4 4 0 0 1 -4 -4v-8a4 4 0 0 1 4 -4ZM15.4 8.3Q17 7.7 16.8 9.5L14.3 12 16.8 14.5Q17 16.3 15.4 15.7L12.3 12.7Q11.6 12 12.3 11.3Z\"/></svg>"
 },
 {
  "key": "star",
  "tr": "Favori",
  "en": "Favorite",
  "group": 1,
  "on": "<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\">\n<!-- Uploaded to: SVG Repo, www.svgrepo.com, Transformed by: SVG Repo Mixer Tools -->\n<svg width=\"80\" height=\"80\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n\n<g id=\"SVGRepo_bgCarrier\" stroke-width=\"0\"/>\n\n<g id=\"SVGRepo_tracerCarrier\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n\n<g id=\"SVGRepo_iconCarrier\"> <path d=\"M9.15316 5.40838C10.4198 3.13613 11.0531 2 12 2C12.9469 2 13.5802 3.13612 14.8468 5.40837L15.1745 5.99623C15.5345 6.64193 15.7144 6.96479 15.9951 7.17781C16.2757 7.39083 16.6251 7.4699 17.3241 7.62805L17.9605 7.77203C20.4201 8.32856 21.65 8.60682 21.9426 9.54773C22.2352 10.4886 21.3968 11.4691 19.7199 13.4299L19.2861 13.9372C18.8096 14.4944 18.5713 14.773 18.4641 15.1177C18.357 15.4624 18.393 15.8341 18.465 16.5776L18.5306 17.2544C18.7841 19.8706 18.9109 21.1787 18.1449 21.7602C17.3788 22.3417 16.2273 21.8115 13.9243 20.7512L13.3285 20.4768C12.6741 20.1755 12.3469 20.0248 12 20.0248C11.6531 20.0248 11.3259 20.1755 10.6715 20.4768L10.0757 20.7512C7.77268 21.8115 6.62118 22.3417 5.85515 21.7602C5.08912 21.1787 5.21588 19.8706 5.4694 17.2544L5.53498 16.5776C5.60703 15.8341 5.64305 15.4624 5.53586 15.1177C5.42868 14.773 5.19043 14.4944 4.71392 13.9372L4.2801 13.4299C2.60325 11.4691 1.76482 10.4886 2.05742 9.54773C2.35002 8.60682 3.57986 8.32856 6.03954 7.77203L6.67589 7.62805C7.37485 7.4699 7.72433 7.39083 8.00494 7.17781C8.28555 6.96479 8.46553 6.64194 8.82547 5.99623L9.15316 5.40838Z\" fill=\"#000000\"/> </g>\n\n</svg>",
  "off": "<svg width=\"80\" height=\"80\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n    <g id=\"style=fill\">\n        <g id=\"star\">\n            <path\n                id=\"vector (Stroke)\"\n                fill-rule=\"evenodd\"\n                clip-rule=\"evenodd\"\n                d=\"M14.4012 3.17499C13.8719 2.11134 13.0447 1.32715 11.9987 1.32715C10.9539 1.32715 10.1241 2.11 9.58985 3.17284L7.82915 6.69424L7.82642 6.69975C7.77359 6.8076 7.64731 6.9611 7.45702 7.10219C7.26737 7.2428 7.0834 7.31975 6.96547 7.34005L6.96441 7.34023L3.77705 7.86979C2.62694 8.06147 1.66106 8.62118 1.34801 9.6015C1.03519 10.5811 1.49663 11.597 2.31964 12.42L4.79964 14.9C4.89724 14.9976 5.0066 15.1815 5.07518 15.4211C5.14334 15.6592 5.1491 15.8751 5.11856 16.0137L5.11813 16.0156L4.40928 19.0806C4.11373 20.3578 4.21624 21.6259 5.12539 22.2893C6.03398 22.9522 7.27361 22.6647 8.40273 21.9946L11.3871 20.2279L11.389 20.2268C11.5232 20.1494 11.7443 20.0896 12.0037 20.0896C12.265 20.0896 12.4816 20.1502 12.6076 20.2249L15.5979 21.995C16.7284 22.6628 17.9695 22.9555 18.878 22.2932C19.7878 21.6299 19.8854 20.3595 19.5908 19.0812L18.8818 16.0156L18.8814 16.0137C18.8508 15.8751 18.8566 15.6592 18.9248 15.4211C18.9933 15.1815 19.1027 14.9976 19.2003 14.9L21.6785 12.4218L21.6795 12.4208C22.5077 11.5978 22.9706 10.5811 22.6552 9.60014C22.3403 8.62044 21.3726 8.06141 20.2233 7.86985L17.0333 7.33985Z\"\n                fill=\"none\"\n                stroke=\"currentColor\"\n                stroke-width=\"1.5\"\n                stroke-linejoin=\"round\"\n                stroke-linecap=\"round\"/>\n        </g>\n    </g>\n</svg>"
 },
 {
  "key": "self",
  "tr": "Profil",
  "en": "Profile",
  "group": 2,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7.75 2.25h8.5a5.75 5.75 0 0 1 5.75 5.75v8a5.75 5.75 0 0 1 -5.75 5.75h-8.5a5.75 5.75 0 0 1 -5.75 -5.75v-8a5.75 5.75 0 0 1 5.75 -5.75ZM7.35 10a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0ZM14.15 10a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0ZM8 14Q8.4 12.8 9.5 14Q12 17 14.5 14Q15.6 12.8 16 14C16 18.5 8 18.5 8 14Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7.75 3h8.5a5 5 0 0 1 5 5v8a5 5 0 0 1 -5 5h-8.5a5 5 0 0 1 -5 -5v-8a5 5 0 0 1 5 -5ZM8.5 14q3.5 4.5 7 0\"/><path fill=\"black\" stroke=\"none\" d=\"M7.35 10a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0ZM14.15 10a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z\"/></svg>"
 },
 {
  "key": "inbox",
  "tr": "Gelen kutusu",
  "en": "Inbox",
  "group": 2,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2.2 11.5 4.7 5Q5.4 3.2 8 3.2H16Q18.6 3.2 19.3 5L21.8 11.5V17Q21.8 20.8 18 20.8H6Q2.2 20.8 2.2 17ZM4.4 11.3H8Q8.8 11.3 9 12Q9.6 14.4 12 14.4T15 12Q15.2 11.3 16 11.3H19.6L17.6 6Q17.3 5 16 5H8Q6.7 5 6.4 6Z\"/></svg>",
  "off": null
 },
 {
  "key": "variant",
  "tr": "Katmanlar",
  "en": "Layers",
  "group": 2,
  "on": "<?xml version=\"1.0\" encoding=\"utf-8\"?><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->\n<svg fill=\"#000000\" width=\"80\" height=\"80\" viewBox=\"0 0 512 512\" xmlns=\"http://www.w3.org/2000/svg\"><title>ionicons-v5-a</title><path d=\"M256,256c-13.47,0-26.94-2.39-37.44-7.17l-148-67.49C63.79,178.26,48,169.25,48,152.24s15.79-26,22.58-29.12L219.86,55.05c20.57-9.4,51.61-9.4,72.19,0l149.37,68.07c6.79,3.09,22.58,12.1,22.58,29.12s-15.79,26-22.58,29.11l-148,67.48C282.94,253.61,269.47,256,256,256ZM432.76,155.14h0Z\"/><path d=\"M441.36,226.81,426.27,220,387.5,237.74l-94,43c-10.5,4.8-24,7.19-37.44,7.19s-26.93-2.39-37.42-7.19l-94.07-43L85.79,220l-15.22,6.84C63.79,229.93,48,239,48,256s15.79,26.08,22.56,29.17l148,67.63C229,357.6,242.49,360,256,360s26.94-2.4,37.44-7.19L441.31,285.2C448.12,282.11,464,273.09,464,256S448.23,229.93,441.36,226.81Z\"/><path d=\"M441.36,330.8,426.27,324,387.5,341.73l-94,42.95c-10.5,4.78-24,7.18-37.44,7.18s-26.93-2.39-37.42-7.18l-94.07-43L85.79,324l-15.22,6.84C63.79,333.93,48,343,48,360s15.79,26.07,22.56,29.15l148,67.59C229,461.52,242.54,464,256,464s26.88-2.48,37.38-7.27l147.92-67.57C448.12,386.08,464,377.06,464,360S448.23,333.93,441.36,330.8Z\"/></svg>",
  "off": null
 },
 {
  "key": "flow",
  "tr": "Akış",
  "en": "Flow",
  "group": 2,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M11 10C7 3 2 7 2 12S7 21 12 12 22 7 22 12 17 21 13 14\"/></svg>",
  "off": null
 },
 {
  "key": "intelligence",
  "tr": "İşlemci",
  "en": "Processor",
  "group": 2,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4v-8a4 4 0 0 1 4 -4ZM10.6 9h2.8a1.6 1.6 0 0 1 1.6 1.6v2.8a1.6 1.6 0 0 1 -1.6 1.6h-2.8a1.6 1.6 0 0 1 -1.6 -1.6v-2.8a1.6 1.6 0 0 1 1.6 -1.6ZM9 1.5h0a1 1 0 0 1 1 1v0.5a1 1 0 0 1 -1 1h-0a1 1 0 0 1 -1 -1v-0.5a1 1 0 0 1 1 -1ZM9 20h0a1 1 0 0 1 1 1v0.5a1 1 0 0 1 -1 1h-0a1 1 0 0 1 -1 -1v-0.5a1 1 0 0 1 1 -1ZM2.5 8h0.5a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-0.5a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1ZM21 8h0.5a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-0.5a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1ZM15 1.5h0a1 1 0 0 1 1 1v0.5a1 1 0 0 1 -1 1h-0a1 1 0 0 1 -1 -1v-0.5a1 1 0 0 1 1 -1ZM15 20h0a1 1 0 0 1 1 1v0.5a1 1 0 0 1 -1 1h-0a1 1 0 0 1 -1 -1v-0.5a1 1 0 0 1 1 -1ZM2.5 14h0.5a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-0.5a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1ZM21 14h0.5a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-0.5a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M9 5h6a4 4 0 0 1 4 4v6a4 4 0 0 1 -4 4h-6a4 4 0 0 1 -4 -4v-6a4 4 0 0 1 4 -4ZM10.6 9h2.8a1.6 1.6 0 0 1 1.6 1.6v2.8a1.6 1.6 0 0 1 -1.6 1.6h-2.8a1.6 1.6 0 0 1 -1.6 -1.6v-2.8a1.6 1.6 0 0 1 1.6 -1.6ZM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3\"/></svg>"
 },
 {
  "key": "attachment",
  "tr": "Dosya",
  "en": "File",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4 7Q4 2.5 8.5 2.5H13Q14.5 2.5 15.5 3.5L19 7Q20 8 20 9.5V17Q20 21.5 15.5 21.5H8.5Q4 21.5 4 17ZM7.8 12h8.4a0.8 0.8 0 0 1 0.8 0.8v0.09999999999999987a0.8 0.8 0 0 1 -0.8 0.8h-8.4a0.8 0.8 0 0 1 -0.8 -0.8v-0.09999999999999987a0.8 0.8 0 0 1 0.8 -0.8ZM7.8 16h5.4a0.8 0.8 0 0 1 0.8 0.8v0.09999999999999987a0.8 0.8 0 0 1 -0.8 0.8h-5.4a0.8 0.8 0 0 1 -0.8 -0.8v-0.09999999999999987a0.8 0.8 0 0 1 0.8 -0.8ZM13.5 4.2V6Q13.5 8.5 16 8.5H18Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4 7Q4 2.5 8.5 2.5H13Q14.5 2.5 15.5 3.5L19 7Q20 8 20 9.5V17Q20 21.5 15.5 21.5H8.5Q4 21.5 4 17ZM13 3V6Q13 9 16 9H19M8 13H16M8 17H13\"/></svg>"
 },
 {
  "key": "camera",
  "tr": "Kamera",
  "en": "Camera",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 5.2Q6.6 5.2 7.4 3.6Q8.1 2.3 10 2.3H14Q15.9 2.3 16.6 3.6Q17.4 5.2 18 5.2Q22.6 5.2 22.6 10V16Q22.6 20.8 18 20.8H6Q1.4 20.8 1.4 16V10Q1.4 5.2 6 5.2ZM7.65 12.6a4.35 4.35 0 1 0 8.7 0a4.35 4.35 0 1 0 -8.7 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "gallery",
  "tr": "Galeri",
  "en": "Gallery",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7.75 2.25h8.5a5.75 5.75 0 0 1 5.75 5.75v8a5.75 5.75 0 0 1 -5.75 5.75h-8.5a5.75 5.75 0 0 1 -5.75 -5.75v-8a5.75 5.75 0 0 1 5.75 -5.75ZM6.05 8a1.95 1.95 0 1 0 3.9 0a1.95 1.95 0 1 0 -3.9 0ZM4.3 17.3 8 13.5Q9 12.5 10.2 13.5L12 15 16.2 10.6Q17.2 9.6 18.4 10.7L20 12.3V16Q20 19.7 16.3 19.7H7.7Q5 19.7 4.3 17.3Z\"/></svg>",
  "off": null
 },
 {
  "key": "make",
  "tr": "Görüntü",
  "en": "Image",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M1.3 18 8.1 8Q9.3 6 10.7 8L14.2 12.8 16.2 10.6Q17.4 9.4 18.5 11L22.8 18Q24 20.5 21 20.5H3Q0 20.5 1.3 18ZM14.200000000000001 5.25a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "transition",
  "tr": "Geçiş",
  "en": "Transition",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-transition-masked\" viewBox=\"0 0 24 24\"><path d=\"M15,2C16.94,2 18.59,2.7 19.95,4.05C21.3,5.41 22,7.06 22,9C22,10.56 21.5,11.96 20.58,13.2C19.64,14.43 18.44,15.27 16.97,15.7L17,15.38V15C17,12.81 16.23,10.93 14.65,9.35C13.07,7.77 11.19,7 9,7H8.63L8.3,7.03C8.73,5.56 9.57,4.36 10.8,3.42C12.04,2.5 13.44,2 15,2M9,8A7,7 0 0,1 16,15A7,7 0 0,1 9,22A7,7 0 0,1 2,15A7,7 0 0,1 9,8M9,10A5,5 0 0,0 4,15A5,5 0 0,0 9,20A5,5 0 0,0 14,15A5,5 0 0,0 9,10Z\" /></svg>",
  "off": null
 },
 {
  "key": "voice",
  "tr": "Ses",
  "en": "Sound",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M3 9h0a1.3 1.3 0 0 1 1.3 1.3v3.4a1.3 1.3 0 0 1 -1.3 1.3h-0a1.3 1.3 0 0 1 -1.3 -1.3v-3.4a1.3 1.3 0 0 1 1.3 -1.3ZM7.5 5h0a1.3 1.3 0 0 1 1.3 1.3v11.4a1.3 1.3 0 0 1 -1.3 1.3h-0a1.3 1.3 0 0 1 -1.3 -1.3v-11.4a1.3 1.3 0 0 1 1.3 -1.3ZM12 2h0a1.3 1.3 0 0 1 1.3 1.3v17.4a1.3 1.3 0 0 1 -1.3 1.3h-0a1.3 1.3 0 0 1 -1.3 -1.3v-17.4a1.3 1.3 0 0 1 1.3 -1.3ZM16.5 6h0a1.3 1.3 0 0 1 1.3 1.3v9.4a1.3 1.3 0 0 1 -1.3 1.3h-0a1.3 1.3 0 0 1 -1.3 -1.3v-9.4a1.3 1.3 0 0 1 1.3 -1.3ZM21 9h0a1.3 1.3 0 0 1 1.3 1.3v3.4a1.3 1.3 0 0 1 -1.3 1.3h-0a1.3 1.3 0 0 1 -1.3 -1.3v-3.4a1.3 1.3 0 0 1 1.3 -1.3Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4\"/></svg>"
 },
 {
  "key": "microphone",
  "tr": "Mikrofon",
  "en": "Microphone",
  "group": 3,
  "on": "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g id=\"background\" stroke-width=\"0\"></g>\n  <g id=\"racer\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></g>\n  <g id=\"icon\">\n    <path d=\"M6 8C6 4.68629 8.68629 2 12 2C15.3137 2 18 4.68629 18 8V13C18 16.3137 15.3137 19 12 19C8.68629 19 6 16.3137 6 13V8Z\" fill=\"#000000\" stroke=\"none\"></path>\n    <path d=\"M21 11V13C21 17.9706 16.9706 22 12 22C7.02944 22 3 17.9706 3 13V11\" stroke=\"#000000\" stroke-width=\"1.5\" stroke-linecap=\"round\"></path>\n  </g>\n</svg>",
  "off": null
 },
 {
  "key": "world",
  "tr": "Web araması",
  "en": "Web search",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2.1 11.1Q2.8 4.5 9 2.4Q6.6 5.4 6.5 11.1ZM8.2 11.1Q8.4 5 12 2Q15.6 5 15.8 11.1ZM17.5 11.1Q17.4 5.4 15 2.4Q21.2 4.5 21.9 11.1Z\"/><path transform=\"rotate(180 12 12)\" d=\"M2.1 11.1Q2.8 4.5 9 2.4Q6.6 5.4 6.5 11.1ZM8.2 11.1Q8.4 5 12 2Q15.6 5 15.8 11.1ZM17.5 11.1Q17.4 5.4 15 2.4Q21.2 4.5 21.9 11.1Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2.5 12a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0 -19 0ZM2.5 12h19M12 2.5C6 6 6 18 12 21.5C18 18 18 6 12 2.5Z\"/></svg>"
 },
 {
  "key": "context",
  "tr": "Bağlam",
  "en": "Context",
  "group": 3,
  "on": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n\n<!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->\n<svg fill=\"#000000\" height=\"80\" width=\"80\" version=\"1.1\" id=\"Icons\"\n    xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\"\n    viewBox=\"0 0 32 32\" xml:space=\"preserve\">\n<path d=\"M26.5,20c-0.8,0-1.5,0.3-2.1,0.7l-2.2-1.5c0.5-0.9,0.8-2,0.8-3.1c0-1.1-0.3-2.1-0.7-3l1.1-0.7c0.6,0.4,1.3,0.7,2.1,0.7\n\tc1.9,0,3.5-1.6,3.5-3.5S27.4,6,25.5,6S22,7.6,22,9.5c0,0.4,0.1,0.8,0.2,1.2l-1,0.7C19.9,9.9,18.1,9,16,9c-1.6,0-3,0.5-4.2,1.4\n\tL8.6,7.2C8.8,6.7,9,6.1,9,5.5C9,3.6,7.4,2,5.5,2S2,3.6,2,5.5S3.6,9,5.5,9c0.6,0,1.2-0.2,1.7-0.4l3.2,3.2C9.5,13,9,14.4,9,16\n\tc0,1.8,0.7,3.5,1.9,4.8l-2,2.5C8.5,23.1,8,23,7.5,23C5.6,23,4,24.6,4,26.5S5.6,30,7.5,30s3.5-1.6,3.5-3.5c0-0.7-0.2-1.4-0.6-1.9\n\tl2-2.5c1,0.6,2.2,1,3.5,1c2,0,3.8-0.9,5.1-2.2l2.1,1.5c-0.1,0.4-0.2,0.8-0.2,1.2c0,1.9,1.6,3.5,3.5,3.5s3.5-1.6,3.5-3.5\n\tS28.4,20,26.5,20z\" />\n</svg>",
  "off": null
 },
 {
  "key": "study",
  "tr": "Öğren ve çalış",
  "en": "Study",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M10.5 3.3Q12 2.5 13.5 3.3L21.7 7Q24 8.2 21.7 9.5L13.5 13.3Q12 14 10.5 13.3L2.3 9.5Q0 8.2 2.3 7ZM5.4 12.7 10 14.9Q12 15.8 14 14.9L18.6 12.7V16.6Q12 22.5 5.4 16.6Z\"/><path d=\"M21.07 8.1h0.010000000000000009a0.87 0.87 0 0 1 0.87 0.87v7.26a0.87 0.87 0 0 1 -0.87 0.87h-0.010000000000000009a0.87 0.87 0 0 1 -0.87 -0.87v-7.26a0.87 0.87 0 0 1 0.87 -0.87Z\"/></svg>",
  "off": null
 },
 {
  "key": "test",
  "tr": "Deney",
  "en": "Experiment",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M12 3 21 12M13 4 3.5 13.5C-1 18 6 25 10.5 20.5L20 11\"/><path stroke=\"none\" fill=\"#000\" d=\"M7 10Q8 13 11 13T15 16L10.5 20.5C6 25-1 18 3.5 13.5Z\"/></svg>",
  "off": null
 },
 {
  "key": "art",
  "tr": "Fırça",
  "en": "Brush",
  "group": 3,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M9.2 11.1 16.6 2.6C19.7-.6 24.4 4.2 21.4 7.3L13 14.5Q12 12.1 9.2 11.1ZM2.2 20.3C4.4 18.4 1.6 14.4 6.8 12.8C12 11.2 14 18.2 10 20.5Q8 21.8 2.7 21.5Q1.2 21.5 2.2 20.3Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M9 12 17 3C19.6.4 23.6 4.4 21 7L12 15M3 21C5 19 2 15 7 13C12 11 14 18 10 20Q8 21 3 21Z\"/></svg>"
 },
 {
  "key": "sparkle",
  "tr": "Parıltı",
  "en": "Sparkle",
  "group": 3,
  "on": "<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\"\n    \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><!-- Uploaded to: SVG Repo, www.svgrepo.com, Transformed by: SVG Repo Mixer Tools -->\n<svg width=\"80\" height=\"80\" viewBox=\"0 0 24 24\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"\n    xmlns:xlink=\"http://www.w3.org/1999/xlink\" fill=\"#000000\">\n\n    <g id=\"SVGRepo_bgCarrier\" stroke-width=\"0\" />\n\n    <g id=\"SVGRepo_tracerCarrier\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\n\n    <g id=\"SVGRepo_iconCarrier\">\n        <title>sparkles_fill</title>\n        <g id=\"页面-1\" stroke=\"none\" stroke-width=\"1\" fill=\"none\" fill-rule=\"evenodd\">\n            <g id=\"Weather\" transform=\"translate(-816.000000, -48.000000)\" fill-rule=\"nonzero\">\n                <g id=\"sparkles_fill\" transform=\"translate(816.000000, 48.000000)\">\n                    <path\n                        d=\"M24,0 L24,24 L0,24 L0,0 L24,0 Z M12.5934901,23.257841 L12.5819402,23.2595131 L12.5108777,23.2950439 L12.4918791,23.2987469 L12.4918791,23.2987469 L12.4767152,23.2950439 L12.4056548,23.2595131 C12.3958229,23.2563662 12.3870493,23.2590235 12.3821421,23.2649074 L12.3780323,23.275831 L12.360941,23.7031097 L12.3658947,23.7234994 L12.3769048,23.7357139 L12.4804777,23.8096931 L12.4953491,23.8136134 L12.4953491,23.8136134 L12.5071152,23.8096931 L12.6106902,23.7357139 L12.6232938,23.7196733 L12.6232938,23.7196733 L12.6266527,23.7031097 L12.609561,23.275831 C12.6075724,23.2657013 12.6010112,23.2592993 12.5934901,23.257841 L12.5934901,23.257841 Z M12.8583906,23.1452862 L12.8445485,23.1473072 L12.6598443,23.2396597 L12.6498822,23.2499052 L12.6498822,23.2499052 L12.6471943,23.2611114 L12.6650943,23.6906389 L12.6699349,23.7034178 L12.6699349,23.7034178 L12.678386,23.7104931 L12.8793402,23.8032389 C12.8914285,23.8068999 12.9022333,23.8029875 12.9078286,23.7952264 L12.9118235,23.7811639 L12.8776777,23.1665331 C12.8752882,23.1545897 12.8674102,23.1470016 12.8583906,23.1452862 L12.8583906,23.1452862 Z M12.1430473,23.1473072 C12.1332178,23.1423925 12.1221763,23.1452606 12.1156365,23.1525954 L12.1099173,23.1665331 L12.0757714,23.7811639 C12.0751323,23.7926639 12.0828099,23.8018602 12.0926481,23.8045676 L12.108256,23.8032389 L12.3092106,23.7104931 L12.3186497,23.7024347 L12.3186497,23.7024347 L12.3225043,23.6906389 L12.340401,23.2611114 L12.337245,23.2485176 L12.337245,23.2485176 L12.3277531,23.2396597 L12.1430473,23.1473072 Z\"\n                        id=\"MingCute\" fill-rule=\"nonzero\"></path>\n                    <path\n                        d=\"M6.17296,13.0036 L6.34297,13.3752 L6.34297,13.3752 C7.07036,14.88 8.21624,16.1431 9.6428,17.0133 L9.90768,17.1685 L9.90768,17.1685 C10.0308,17.2377 10.0308,17.4149 9.90768,17.4842 C9.81836,17.5344 9.73005,17.5862 9.6428,17.6394 C8.21624,18.5095 7.07036,19.7727 6.34297,21.2775 L6.17296,21.649 L6.17296,21.649 C6.10635,21.7989 5.89365,21.7989 5.82704,21.649 L5.65703,21.2775 L5.65703,21.2775 C4.92964,19.7727 3.78376,18.5095 2.3572,17.6394 C2.26995,17.5862 2.18164,17.5344 2.09232,17.4842 C1.96923,17.4149 1.96923,17.2377 2.09232,17.1685 L2.3572,17.0133 L2.3572,17.0133 C3.78376,16.1431 4.92964,14.88 5.65703,13.3752 L5.82704,13.0036 L5.82704,13.0036 C5.89365,12.8538 6.10635,12.8538 6.17296,13.0036 Z M15.0779,2.72991 C15.1747,2.94774 15.2716,3.16544 15.3754,3.38009 C16.6483,6.01348 18.6536,8.22403 21.1501,9.74673 C21.3028,9.83987 21.4573,9.93043 21.6137,10.0184 C21.8291,10.1395 21.8291,10.4497 21.6137,10.5708 C21.4573,10.6588 21.3028,10.7493 21.1501,10.8425 C18.6536,12.3651 16.6483,14.5757 15.3754,17.2091 C15.2716,17.4237 15.1747,17.6414 15.0779,17.8593 C14.9613,18.1215 14.5891,18.1215 14.4725,17.8593 C14.3757,17.6414 14.2788,17.4237 14.175,17.2091 C12.9021,14.5757 10.8968,12.3651 8.40031,10.8425 C8.24761,10.7493 8.09308,10.6588 7.93676,10.5708 C7.72136,10.4497 7.72136,10.1395 7.93676,10.0184 C8.09308,9.93043 8.24761,9.83987 8.40031,9.74673 C10.8968,8.22403 12.9021,6.01348 14.175,3.38009 C14.2786,3.16578 14.3757,2.94781 14.4725,2.72991 C14.5891,2.46764 14.9613,2.46764 15.0779,2.72991 Z\"\n                        id=\"形状\" fill=\"#000000\"></path>\n                </g>\n            </g>\n        </g>\n    </g>\n\n</svg>",
  "off": null
 },
 {
  "key": "new",
  "tr": "Yeni sohbet",
  "en": "New chat",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M12 4H8Q3 4 3 9V16Q3 21 8 21H15Q20 21 20 16V12\"/><path stroke=\"none\" fill=\"#000\" d=\"M9.2 10.5 17.6 2.1C20.1-.4 24.4 3.9 21.9 6.4L13.5 14.8 9 15.8Q8 16 8.2 15Z\"/></svg>",
  "off": null
 },
 {
  "key": "edit",
  "tr": "Düzenle",
  "en": "Edit",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M14 5 16 3C19 0 24 5 21 8L19 10Z\"/><path stroke=\"none\" fill=\"#000\" d=\"M3.4 14.6 13.7 4.3 19.7 10.3 9.4 20.6 3.2 21.7Q2 22 2.3 20.8Z\"/></svg>",
  "off": null
 },
 {
  "key": "copy",
  "tr": "Kopyala",
  "en": "Copy",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M15 5Q14 3 11 3H7Q3 3 3 7V11Q3 14 5 15\"/><path stroke=\"none\" fill=\"#000\" d=\"M11.5 7.5h6a4 4 0 0 1 4 4v6a4 4 0 0 1 -4 4h-6a4 4 0 0 1 -4 -4v-6a4 4 0 0 1 4 -4Z\"/></svg>",
  "off": null
 },
 {
  "key": "delete",
  "tr": "Sil",
  "en": "Delete",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.7 8.6H19.3L18.8 18Q18.6 22 14 22H10Q5.4 22 5.2 18ZM9.9 10.6h0a0.9 0.9 0 0 1 0.9 0.9v6.2a0.9 0.9 0 0 1 -0.9 0.9h-0a0.9 0.9 0 0 1 -0.9 -0.9v-6.2a0.9 0.9 0 0 1 0.9 -0.9ZM14.1 10.6h0a0.9 0.9 0 0 1 0.9 0.9v6.2a0.9 0.9 0 0 1 -0.9 0.9h-0a0.9 0.9 0 0 1 -0.9 -0.9v-6.2a0.9 0.9 0 0 1 0.9 -0.9Z\"/><path d=\"M3.6 5.1h16.8a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-16.8a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1Z\"/><path d=\"M8 6Q8 1.7 12 1.7T16 6Z\"/></svg>",
  "off": null
 },
 {
  "key": "plus",
  "tr": "Artı",
  "en": "Plus",
  "group": 4,
  "on": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<svg width=\"80\" height=\"80\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M7 12L12 12M12 12L17 12M12 12V7M12 12L12 17\" stroke=\"#000000\" stroke-width=\"2\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\" />\n</svg>",
  "off": null
 },
 {
  "key": "x",
  "tr": "Kapat",
  "en": "Close",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7\"/></svg>",
  "off": null
 },
 {
  "key": "arrow",
  "tr": "Gönder",
  "en": "Send",
  "group": 4,
  "on": "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M12 20V5\" stroke=\"black\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <path d=\"M5.5 11.5L12 5L18.5 11.5\" stroke=\"black\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>",
  "off": null
 },
 {
  "key": "arrov",
  "tr": "Aşağı",
  "en": "Down",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M5 9l7 7 7-7\"/></svg>",
  "off": null
 },
 {
  "key": "route",
  "tr": "Yönlendir",
  "en": "Forward",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M5 4v6q0 6 6 6h8M14 11l5 5-5 5\"/></svg>",
  "off": null
 },
 {
  "key": "upload",
  "tr": "Yükle",
  "en": "Upload",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M12 15V3M7 8l5-5 5 5M3.5 15v2q0 4 4 4h9q4 0 4-4v-2\"/></svg>",
  "off": null
 },
 {
  "key": "download",
  "tr": "İndir",
  "en": "Download",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M12 3v12M7 10l5 5 5-5M3.5 15v2q0 4 4 4h9q4 0 4-4v-2\"/></svg>",
  "off": null
 },
 {
  "key": "select",
  "tr": "Seç",
  "en": "Select",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M9 3H7Q3 3 3 7V9M15 3h2q4 0 4 4v2M3 15v2q0 4 4 4h2M21 15v2q0 4-4 4h-2M8 12l3 3 5-6\"/></svg>",
  "off": null
 },
 {
  "key": "expand",
  "tr": "Genişlet",
  "en": "Expand",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M9 3H6Q3 3 3 6V9M15 3h3q3 0 3 3v3M3 15v3q0 3 3 3h3M21 15v3q0 3-3 3h-3\"/></svg>",
  "off": null
 },
 {
  "key": "shrink",
  "tr": "Daralt",
  "en": "Collapse",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M3 9H6Q9 9 9 6V3M15 3v3q0 3 3 3h3M3 15h3q3 0 3 3v3M21 15h-3q-3 0-3 3v3\"/></svg>",
  "off": null
 },
 {
  "key": "regenerate",
  "tr": "Yeniden üret",
  "en": "Regenerate",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M3 10A9 9 0 0 1 19 6L21 9M21 4V9H16M21 14A9 9 0 0 1 5 18L3 15M3 20V15H8\"/></svg>",
  "off": null
 },
 {
  "key": "play",
  "tr": "Oynat",
  "en": "Play",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 5Q6 1.5 9 3.5L20 10Q23 12 20 14L9 20.5Q6 22.5 6 19Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 5Q6 1.5 9 3.5L20 10Q23 12 20 14L9 20.5Q6 22.5 6 19Z\"/></svg>"
 },
 {
  "key": "stop",
  "tr": "Durdur",
  "en": "Stop",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M9 5h6a4 4 0 0 1 4 4v6a4 4 0 0 1 -4 4h-6a4 4 0 0 1 -4 -4v-6a4 4 0 0 1 4 -4Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M9 5h6a4 4 0 0 1 4 4v6a4 4 0 0 1 -4 4h-6a4 4 0 0 1 -4 -4v-6a4 4 0 0 1 4 -4Z\"/></svg>"
 },
 {
  "key": "checkmark",
  "tr": "Onay",
  "en": "Check",
  "group": 4,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0ZM7 12.7Q6.5 11 8.3 11.3L10.7 13.7 15.8 8.5Q17.6 8 17.2 9.9L11.4 15.8Q10.7 16.5 10 15.8Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2.5 12a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0 -19 0ZM7.7 12.1l3 3 5.8-6\"/></svg>"
 },
 {
  "key": "lock",
  "tr": "Kilit",
  "en": "Lock",
  "group": 5,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M8 9h8a4 4 0 0 1 4 4v5a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4v-5a4 4 0 0 1 4 -4ZM12 13h0a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-0a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1ZM6.5 9V7a5.5 5.5 0 0 1 11 0v2h-2V7a3.5 3.5 0 0 0-7 0v2Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M8 9.5h8a3.5 3.5 0 0 1 3.5 3.5v5a3.5 3.5 0 0 1 -3.5 3.5h-8a3.5 3.5 0 0 1 -3.5 -3.5v-5a3.5 3.5 0 0 1 3.5 -3.5ZM7.5 9V7a4.5 4.5 0 0 1 9 0v2M12 14v3\"/></svg>"
 },
 {
  "key": "lock_reset",
  "tr": "Şifre sıfırla",
  "en": "Reset password",
  "group": 5,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" height=\"24px\" viewBox=\"0 -960 960 960\" width=\"24px\" fill=\"#e3e3e3\"><path d=\"M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480h80q0 66 25 124.5t68.5 102q43.5 43.5 102 69T480-159q134 0 227-93t93-227q0-134-93-227t-227-93q-89 0-161.5 43.5T204-640h116v80H80v-240h80v80q55-73 138-116.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm-80-240q-17 0-28.5-11.5T360-360v-120q0-17 11.5-28.5T400-520v-40q0-33 23.5-56.5T480-640q33 0 56.5 23.5T560-560v40q17 0 28.5 11.5T600-480v120q0 17-11.5 28.5T560-320H400Zm40-200h80v-40q0-17-11.5-28.5T480-600q-17 0-28.5 11.5T440-560v40Z\"/></svg>",
  "off": null
 },
 {
  "key": "theme",
  "tr": "Görünüm",
  "en": "Appearance",
  "group": 5,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M5.800000000000001 2.2h12.400000000000002a3.6 3.6 0 0 1 3.6 3.6v3.999999999999999a3.6 3.6 0 0 1 -3.6 3.6h-12.400000000000002a3.6 3.6 0 0 1 -3.6 -3.6v-3.999999999999999a3.6 3.6 0 0 1 3.6 -3.6ZM7.95 3.7h0a0.95 0.95 0 0 1 0.95 0.95v2.4a0.95 0.95 0 0 1 -0.95 0.95h-0a0.95 0.95 0 0 1 -0.95 -0.95v-2.4a0.95 0.95 0 0 1 0.95 -0.95Z\"/><path d=\"M6 14.8H18Q18 16.8 14.8 16.8V20A2.8 2.8 0 0 1 9.2 20V16.8Q6 16.8 6 14.8Z\"/></svg>",
  "off": null
 },
 {
  "key": "storage",
  "tr": "Depolama",
  "en": "Storage",
  "group": 5,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2.5 6C2.5.7 21.5.7 21.5 6S2.5 11.3 2.5 6ZM2.5 9.5C6 12.4 18 12.4 21.5 9.5V12C21.5 17.3 2.5 17.3 2.5 12ZM2.5 15.5C6 18.4 18 18.4 21.5 15.5V18C21.5 23.3 2.5 23.3 2.5 18Z\"/></svg>",
  "off": null
 },
 {
  "key": "warning",
  "tr": "Uyarı",
  "en": "Warning",
  "group": 5,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M9.2 2.8Q12 0 14.8 2.8L21.2 9.2Q24 12 21.2 14.8L14.8 21.2Q12 24 9.2 21.2L2.8 14.8Q0 12 2.8 9.2ZM12 6.5h0a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-0a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1ZM10.84 16.5a1.16 1.16 0 1 0 2.32 0a1.16 1.16 0 1 0 -2.32 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "features",
  "tr": "Özellikler",
  "en": "Features",
  "group": 5,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M10 3Q12 1 14 3L16 5H18Q20 5 20 8V9L21 10Q23 12 21 14L20 15V17Q20 19 17 19H16L14 21Q12 23 10 21L8 19H6Q4 19 4 16V15L3 14Q1 12 3 10L4 9V7Q4 5 7 5H8ZM8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "copyrights",
  "tr": "Telif",
  "en": "Copyright",
  "group": 5,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0ZM16 8Q17 10 14.8 9.6A3.65 3.65 0 1 0 14.8 14.4Q17 14 16 16A5.65 5.65 0 1 1 16 8Z\"/></svg>",
  "off": null
 },
 {
  "key": "home",
  "tr": "Ana sayfa",
  "en": "Home",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 10Q2 8.4 4 7L9.4 2.8Q12 .7 14.6 2.8L20 7Q22 8.4 22 10V17.5Q22 22 17.5 22H15V16Q15 13 12 13T9 16V22H6.5Q2 22 2 17.5Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 10Q2 8.4 4 7L9.4 2.8Q12 .7 14.6 2.8L20 7Q22 8.4 22 10V17.5Q22 22 17.5 22H15V16Q15 13 12 13T9 16V22H6.5Q2 22 2 17.5Z\"/></svg>"
 },
 {
  "key": "search",
  "tr": "Ara",
  "en": "Search",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M1.8000000000000007 10.4a8.6 8.6 0 1 0 17.2 0a8.6 8.6 0 1 0 -17.2 0ZM4.300000000000001 10.4a6.1 6.1 0 1 0 12.2 0a6.1 6.1 0 1 0 -12.2 0Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.6\" d=\"M16 16 21 21\"/></svg>",
  "off": null
 },
 {
  "key": "settings",
  "tr": "Ayarlar",
  "en": "Settings",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M3 5h18a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-18a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1ZM3 11h18a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-18a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1ZM3 17h18a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-18a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1Z\"/><path d=\"M4.9 6a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0ZM12.9 12a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0ZM5.9 18a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "bell",
  "tr": "Bildirimler",
  "en": "Notifications",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.6 10C4.6 0 19.4 0 19.4 10Q19.4 13.5 21.2 15.3Q23.5 18.6 19 18.6H5Q.5 18.6 2.8 15.3Q4.6 13.5 4.6 10ZM8.6 20Q12 25.5 15.4 20Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.6 10C4.6 0 19.4 0 19.4 10Q19.4 13.5 21.2 15.3Q23.5 18.6 19 18.6H5Q.5 18.6 2.8 15.3Q4.6 13.5 4.6 10ZM10 21Q12 22.8 14 21\"/></svg>"
 },
 {
  "key": "calendar",
  "tr": "Takvim",
  "en": "Calendar",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 4h12a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-10a4 4 0 0 1 4 -4ZM4.85 8h14.3a0.85 0.85 0 0 1 0.85 0.85v0a0.85 0.85 0 0 1 -0.85 0.85h-14.3a0.85 0.85 0 0 1 -0.85 -0.85v-0a0.85 0.85 0 0 1 0.85 -0.85ZM5.85 13a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0ZM5.85 17a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0ZM10.85 13a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0ZM10.85 17a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0ZM15.85 13a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0ZM15.85 17a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.35\" d=\"M7 2v4M17 2v4\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6.7 4.7h10.600000000000001a4 4 0 0 1 4 4v8.600000000000001a4 4 0 0 1 -4 4h-10.600000000000001a4 4 0 0 1 -4 -4v-8.600000000000001a4 4 0 0 1 4 -4ZM7 2v4M17 2v4M3 9h18M7 13h.1M12 13h.1M17 13h.1M7 17h.1M12 17h.1\"/></svg>"
 },
 {
  "key": "clock",
  "tr": "Saat",
  "en": "Clock",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0ZM11 6Q12 4.5 13 6V11.5L16.5 13.5Q17 15.3 15.5 15.2L11 12.6Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2.6999999999999993 12a9.3 9.3 0 1 0 18.6 0a9.3 9.3 0 1 0 -18.6 0ZM12 6v6l4 2.3\"/></svg>"
 },
 {
  "key": "pin",
  "tr": "Konum",
  "en": "Location",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M12 1.5A8.5 8.5 0 0 1 20.5 10Q20.5 15.5 13.6 21.9Q12 23.3 10.4 21.9Q3.5 15.5 3.5 10A8.5 8.5 0 0 1 12 1.5ZM8.85 10a3.15 3.15 0 1 0 6.3 0a3.15 3.15 0 1 0 -6.3 0Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M12 1.5A8.5 8.5 0 0 1 20.5 10Q20.5 15.5 13.6 21.9Q12 23.3 10.4 21.9Q3.5 15.5 3.5 10A8.5 8.5 0 0 1 12 1.5ZM8.85 10a3.15 3.15 0 1 0 6.3 0a3.15 3.15 0 1 0 -6.3 0Z\"/></svg>"
 },
 {
  "key": "compass",
  "tr": "Pusula",
  "en": "Compass",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0ZM16 6.6Q18 6 17.4 8L14.5 14.5 8 17.4Q6 18 6.6 16L9.5 9.5ZM10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "map",
  "tr": "Harita",
  "en": "Map",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M1.8 6Q1.8 4.8 3 4.3L7.4 2.5V18.8L3.7 20.4Q1.8 21.1 1.8 19ZM9.2 2.6 14.8 5V21.4L9.2 19ZM16.6 5 20.4 3.5Q22.2 2.7 22.2 5V18Q22.2 19.2 21 19.7L16.6 21.5Z\"/></svg>",
  "off": null
 },
 {
  "key": "flag",
  "tr": "Bayrak",
  "en": "Flag",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4 4Q8 1 12 3T20 3V14Q16 16 12 14T4 15Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.3\" d=\"M4 4v17\"/></svg>",
  "off": null
 },
 {
  "key": "link",
  "tr": "Bağlantı",
  "en": "Link",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.5\" d=\"M9 7 11 5C18-2 26 6 19 13L17 15M7 9 5 11C-2 18 6 26 13 19L15 17M8 16 16 8\"/></svg>",
  "off": null
 },
 {
  "key": "bookmark",
  "tr": "Yer imi",
  "en": "Bookmark",
  "group": 6,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.5 6Q4.5 2 8.5 2H15.5Q19.5 2 19.5 6V20Q19.5 23 17 21.5L12 18 7 21.5Q4.5 23 4.5 20Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.5 6Q4.5 2 8.5 2H15.5Q19.5 2 19.5 6V20Q19.5 23 17 21.5L12 18 7 21.5Q4.5 23 4.5 20Z\"/></svg>"
 },
 {
  "key": "mail",
  "tr": "E-posta",
  "en": "Email",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7 3h10a5 5 0 0 1 5 5v8a5 5 0 0 1 -5 5h-10a5 5 0 0 1 -5 -5v-8a5 5 0 0 1 5 -5ZM4.8 7.5Q4.6 5.7 6.1 6.1L11 10Q12 10.8 13 10L17.9 6.1Q19.4 5.7 19.2 7.5L13.5 12Q12 13 10.5 12Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6.5 3.8h11a4 4 0 0 1 4 4v8.4a4 4 0 0 1 -4 4h-11a4 4 0 0 1 -4 -4v-8.4a4 4 0 0 1 4 -4ZM6 7.8 11 11.6Q12 12.4 13 11.6L18 7.8\"/></svg>"
 },
 {
  "key": "people",
  "tr": "Ekip",
  "en": "Team",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.35 8a4.65 4.65 0 1 0 9.3 0a4.65 4.65 0 1 0 -9.3 0ZM1 19Q1 14 9 14T17 19Q17 21 14 21H4Q1 21 1 19ZM14.2 4.6C21 .7 24 12 16 12H14.3Q17 8 14.2 4.6ZM16.3 13.8Q23 13.7 23 18Q23 20.5 18.7 20.5Q19.6 16.6 16.3 13.8Z\"/></svg>",
  "off": null
 },
 {
  "key": "phone",
  "tr": "Telefon",
  "en": "Phone",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4 2.7Q7 1 8.3 3.8L10.1 7.7Q10.7 9.4 8.5 11.3Q10 14.5 13.2 15.6Q15.1 13.1 17 14L21 16Q23 17.1 21.4 20C17 27 1 13 2 5.6Q2.2 4 4 2.7Z\"/></svg>",
  "off": null
 },
 {
  "key": "video",
  "tr": "Video",
  "en": "Video",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M5.5 4.5h6.6a4 4 0 0 1 4 4v7a4 4 0 0 1 -4 4h-6.6a4 4 0 0 1 -4 -4v-7a4 4 0 0 1 4 -4ZM17.7 9 21 6.9Q22.8 5.9 22.8 8V16Q22.8 18 21 17.1L17.7 15Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 5h5.5a4 4 0 0 1 4 4v6a4 4 0 0 1 -4 4h-5.5a4 4 0 0 1 -4 -4v-6a4 4 0 0 1 4 -4ZM15.5 10 20.5 7Q22 6.5 22 8V16Q22 17.5 20.5 17L15.5 14\"/></svg>"
 },
 {
  "key": "headphones",
  "tr": "Kulaklık",
  "en": "Headphones",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.2\" d=\"M3 15V12a9 9 0 0 1 18 0v3\"/><path d=\"M4.9 11h0.5999999999999996a3 3 0 0 1 3 3v4a3 3 0 0 1 -3 3h-0.5999999999999996a3 3 0 0 1 -3 -3v-4a3 3 0 0 1 3 -3ZM18.5 11h0.5999999999999996a3 3 0 0 1 3 3v4a3 3 0 0 1 -3 3h-0.5999999999999996a3 3 0 0 1 -3 -3v-4a3 3 0 0 1 3 -3Z\"/></svg>",
  "off": null
 },
 {
  "key": "music",
  "tr": "Müzik",
  "en": "Music",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7 6Q7 4 9 3.7L19 1.8Q21 1.6 21 3.8V7L7 9.6Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"2\" d=\"M8 8V18M20 6V16\"/><path d=\"M2.0999999999999996 18.4a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM14.100000000000001 16a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "volume",
  "tr": "Ses düzeyi",
  "en": "Volume",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.5 8H7L11 4.5Q13.5 2.5 13.5 6V18Q13.5 21.5 11 19.5L7 16H4.5Q1.5 16 1.5 13V11Q1.5 8 4.5 8Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"1.95\" d=\"M16.5 9Q19 12 16.5 15M19.5 6Q25 12 19.5 18\"/></svg>",
  "off": null
 },
 {
  "key": "mute",
  "tr": "Sessiz",
  "en": "Mute",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.5 8H7L11 4.5Q13.5 2.5 13.5 6V18Q13.5 21.5 11 19.5L7 16H4.5Q1.5 16 1.5 13V11Q1.5 8 4.5 8Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"1.95\" d=\"M17 9.5 22 14.5M22 9.5 17 14.5\"/></svg>",
  "off": null
 },
 {
  "key": "language",
  "tr": "Dil",
  "en": "Language",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.15\" d=\"M2 5h12M8 2.5V5M12 5Q11 12 3 16M5 8q1.5 4 6 6M12 21l4.4-11q.6-1.5 1.2 0L22 21M14 17h6\"/></svg>",
  "off": null
 },
 {
  "key": "mention",
  "tr": "Bahset",
  "en": "Mention",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.05\" d=\"M16.5 8v6C16.5 19 22 17 22 12A10 10 0 1 0 16 21M16.5 12a4.5 4.5 0 1 0-9 0a4.5 4.5 0 0 0 9 0\"/></svg>",
  "off": null
 },
 {
  "key": "share",
  "tr": "Paylaş",
  "en": "Share",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.3\" d=\"M18 5 6 12 18 19\"/><path d=\"M1.4 12a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0ZM14.4 5a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0ZM14.4 19a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "megaphone",
  "tr": "Duyuru",
  "en": "Announcement",
  "group": 7,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 10Q2 7 6 7H8V16H6Q2 16 2 13ZM10 7 17 3Q19 2 19 4V19Q19 21 17 20L10 16ZM20.5 8.5Q25 11.5 20.5 14.5Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"3.2\" d=\"M6 15l2 5\"/></svg>",
  "off": null
 },
 {
  "key": "folder",
  "tr": "Klasör",
  "en": "Folder",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 7Q2 3 6 3H9Q10 3 11 4L13 6H18Q22 6 22 10V17Q22 21 18 21H6Q2 21 2 17Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 7Q2 3 6 3H9Q10 3 11 4L13 6H18Q22 6 22 10V17Q22 21 18 21H6Q2 21 2 17Z\"/></svg>"
 },
 {
  "key": "archive",
  "tr": "Arşiv",
  "en": "Archive",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M3.5 3h17a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-17a2 2 0 0 1 -2 -2v-1a2 2 0 0 1 2 -2ZM3.2 9.5H20.8V17Q20.8 21 16.8 21H7.2Q3.2 21 3.2 17ZM9 12h6a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1Z\"/></svg>",
  "off": null
 },
 {
  "key": "shield",
  "tr": "Koruma",
  "en": "Protection",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4 5 11 2Q12 1.6 13 2L20 5Q21 5.4 21 7Q21 17 13 21.8Q12 22.5 11 21.8Q3 17 3 7Q3 5.4 4 5ZM7.6 12Q7.4 10.4 9 10.6L11 12.6 15.3 8.3Q17 8 16.7 9.7L11.7 14.7Q11 15.4 10.3 14.7Z\"/></svg>",
  "off": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4 5 11 2Q12 1.6 13 2L20 5Q21 5.4 21 7Q21 17 13 21.8Q12 22.5 11 21.8Q3 17 3 7Q3 5.4 4 5ZM8 11.5l3 3 5-5\"/></svg>"
 },
 {
  "key": "key",
  "tr": "Anahtar",
  "en": "Key",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M8.8 8.5a6.7 6.7 0 1 0 13.4 0a6.7 6.7 0 1 0 -13.4 0ZM15.15 7a1.85 1.85 0 1 0 3.7 0a1.85 1.85 0 1 0 -3.7 0Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"3\" d=\"M12 12 3.5 20.5M4 20h4M7 17h3\"/></svg>",
  "off": null
 },
 {
  "key": "fingerprint",
  "tr": "Parmak izi",
  "en": "Fingerprint",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" d=\"M3 9C5-1 21 0 21 11V14M3 13v3M6 19Q7 16 7 11C7 4 17 4 17 11Q17 16 15 21M11 11Q11 18 9.5 21M20 18v.1\"/></svg>",
  "off": null
 },
 {
  "key": "eye",
  "tr": "Göster",
  "en": "Show",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 10.3Q12-2.1 22 10.3Q23.3 12 22 13.7Q12 26.1 2 13.7Q.7 12 2 10.3ZM7.4 12a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0ZM9.7 12a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "hidden",
  "tr": "Gizle",
  "en": "Hide",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.2\" d=\"M3 3 21 21\"/><path d=\"M7.8 5Q15 1.7 22 10.5Q23.4 12 22 13.5L19.2 16.4 16.5 13.7Q18 6.4 11 8.2ZM16.2 19Q9 22.3 2 13.5Q.6 12 2 10.5L4.8 7.6 7.5 10.3Q6 17.6 13 15.8Z\"/></svg>",
  "off": null
 },
 {
  "key": "qr",
  "tr": "QR kod",
  "en": "QR code",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.6 2h3.8a2.6 2.6 0 0 1 2.6 2.6v3.8a2.6 2.6 0 0 1 -2.6 2.6h-3.8a2.6 2.6 0 0 1 -2.6 -2.6v-3.8a2.6 2.6 0 0 1 2.6 -2.6ZM5.5 4.5h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1ZM15.6 2h3.8a2.6 2.6 0 0 1 2.6 2.6v3.8a2.6 2.6 0 0 1 -2.6 2.6h-3.8a2.6 2.6 0 0 1 -2.6 -2.6v-3.8a2.6 2.6 0 0 1 2.6 -2.6ZM16.5 4.5h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1ZM4.6 13h3.8a2.6 2.6 0 0 1 2.6 2.6v3.8a2.6 2.6 0 0 1 -2.6 2.6h-3.8a2.6 2.6 0 0 1 -2.6 -2.6v-3.8a2.6 2.6 0 0 1 2.6 -2.6ZM5.5 15.5h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1ZM14 13h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1ZM20 13h1a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1ZM14 19h4a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-1a1 1 0 0 1 1 -1Z\"/></svg>",
  "off": null
 },
 {
  "key": "wallet",
  "tr": "Cüzdan",
  "en": "Wallet",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 6h12a4 4 0 0 1 4 4v7a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-7a4 4 0 0 1 4 -4ZM16 10h2a3 3 0 0 1 3 3v1a3 3 0 0 1 -3 3h-2a3 3 0 0 1 -3 -3v-1a3 3 0 0 1 3 -3ZM14.85 13.5a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"1.95\" d=\"M3.2 10V8Q3.2 5 6 4.4L15 2.6Q18 2 18 6\"/></svg>",
  "off": null
 },
 {
  "key": "card",
  "tr": "Kart",
  "en": "Card",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M2 8Q2 4 6 4H18Q22 4 22 8ZM2 10H22V16Q22 20 18 20H6Q2 20 2 16ZM6 14h4a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1Z\"/></svg>",
  "off": null
 },
 {
  "key": "bag",
  "tr": "Alışveriş",
  "en": "Shopping",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M3.2 10Q3.5 7 6 7H18Q20.5 7 20.8 10L21.5 18Q22 22 17 22H7Q2 22 2.5 18Z\"/><path fill=\"none\" stroke=\"#000\" stroke-width=\"1.95\" d=\"M8 8V6a4 4 0 0 1 8 0v2\"/></svg>",
  "off": null
 },
 {
  "key": "gift",
  "tr": "Hediye",
  "en": "Gift",
  "group": 8,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"1.95\" d=\"M12 8C2 8 6-5 12 8C18-5 22 8 12 8\"/><path d=\"M3.6 7h5.8a1.6 1.6 0 0 1 1.6 1.6v1.7999999999999998a1.6 1.6 0 0 1 -1.6 1.6h-5.8a1.6 1.6 0 0 1 -1.6 -1.6v-1.7999999999999998a1.6 1.6 0 0 1 1.6 -1.6ZM4.6 13.5h4.8a1.6 1.6 0 0 1 1.6 1.6v4.8a1.6 1.6 0 0 1 -1.6 1.6h-4.8a1.6 1.6 0 0 1 -1.6 -1.6v-4.8a1.6 1.6 0 0 1 1.6 -1.6ZM14.6 7h5.8a1.6 1.6 0 0 1 1.6 1.6v1.7999999999999998a1.6 1.6 0 0 1 -1.6 1.6h-5.8a1.6 1.6 0 0 1 -1.6 -1.6v-1.7999999999999998a1.6 1.6 0 0 1 1.6 -1.6ZM14.6 13.5h4.8a1.6 1.6 0 0 1 1.6 1.6v4.8a1.6 1.6 0 0 1 -1.6 1.6h-4.8a1.6 1.6 0 0 1 -1.6 -1.6v-4.8a1.6 1.6 0 0 1 1.6 -1.6Z\"/></svg>",
  "off": null
 },
 {
  "key": "sun",
  "tr": "Güneş",
  "en": "Sun",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6.4 12a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z\"/><g transform=\"rotate(0 12 12)\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" d=\"M12 1.8V4\"/></g><g transform=\"rotate(45 12 12)\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" d=\"M12 1.8V4\"/></g><g transform=\"rotate(90 12 12)\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" d=\"M12 1.8V4\"/></g><g transform=\"rotate(135 12 12)\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" d=\"M12 1.8V4\"/></g><g transform=\"rotate(180 12 12)\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" d=\"M12 1.8V4\"/></g><g transform=\"rotate(225 12 12)\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" d=\"M12 1.8V4\"/></g><g transform=\"rotate(270 12 12)\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" d=\"M12 1.8V4\"/></g><g transform=\"rotate(315 12 12)\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" d=\"M12 1.8V4\"/></g></svg>",
  "off": null
 },
 {
  "key": "moon",
  "tr": "Ay",
  "en": "Moon",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M11 2Q12.5 2 12 3.4C9 9 15 15 20.6 12Q22 11.5 22 13A10 10 0 1 1 11 2Z\"/></svg>",
  "off": null
 },
 {
  "key": "cloud",
  "tr": "Bulut",
  "en": "Cloud",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 20C-1 20-1 10 5 9C6 1 18 1 19 10C25 11 24 20 18 20Z\"/></svg>",
  "off": null
 },
 {
  "key": "bolt",
  "tr": "Şimşek",
  "en": "Lightning",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M13 2Q15.4-.2 15 3L13.6 9.4H19Q21 9.4 19.5 11.5L11 22Q8.6 24 9 21L10.4 14.5H5Q3 14.5 4.5 12.5Z\"/></svg>",
  "off": null
 },
 {
  "key": "wifi",
  "tr": "Wi-Fi",
  "en": "Wi-Fi",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.3\" d=\"M2 8Q12-.2 22 8M5.5 12Q12 6.5 18.5 12M8.5 16Q12 13 15.5 16\"/><path d=\"M10.4 19.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z\"/></svg>",
  "off": null
 },
 {
  "key": "battery",
  "tr": "Pil",
  "en": "Battery",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4.5 6h12a3.5 3.5 0 0 1 3.5 3.5v5a3.5 3.5 0 0 1 -3.5 3.5h-12a3.5 3.5 0 0 1 -3.5 -3.5v-5a3.5 3.5 0 0 1 3.5 -3.5ZM15.5 8h1a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1 -1.5 1.5h-1a1.5 1.5 0 0 1 -1.5 -1.5v-5a1.5 1.5 0 0 1 1.5 -1.5ZM22 9.5h0a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-0a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1Z\"/></svg>",
  "off": null
 },
 {
  "key": "laptop",
  "tr": "Dizüstü",
  "en": "Laptop",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M3 17V7Q3 4 6 4H18Q21 4 21 7V17ZM1 18.3H23Q23 21 19 21H5Q1 21 1 18.3Z\"/></svg>",
  "off": null
 },
 {
  "key": "mobile",
  "tr": "Mobil",
  "en": "Mobile",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M9 1.5h6a4 4 0 0 1 4 4v13a4 4 0 0 1 -4 4h-6a4 4 0 0 1 -4 -4v-13a4 4 0 0 1 4 -4ZM9.85 18.8h4.3a0.85 0.85 0 0 1 0.85 0.85v0a0.85 0.85 0 0 1 -0.85 0.85h-4.3a0.85 0.85 0 0 1 -0.85 -0.85v-0a0.85 0.85 0 0 1 0.85 -0.85Z\"/></svg>",
  "off": null
 },
 {
  "key": "code",
  "tr": "Kod",
  "en": "Code",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2.4\" d=\"M6.5 7 1.8 12 6.5 17M17.5 7 22.2 12 17.5 17M14 4 10 20\"/></svg>",
  "off": null
 },
 {
  "key": "terminal",
  "tr": "Terminal",
  "en": "Terminal",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M7 3h10a5 5 0 0 1 5 5v8a5 5 0 0 1 -5 5h-10a5 5 0 0 1 -5 -5v-8a5 5 0 0 1 5 -5ZM5.6 9.3Q5.4 7.5 7 7.9L10.5 11.3Q11.2 12 10.5 12.7L7 16.1Q5.3 16.5 5.6 14.7L8.4 12ZM13 14.4h4a1 1 0 0 1 1 1v0a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-0a1 1 0 0 1 1 -1Z\"/></svg>",
  "off": null
 },
 {
  "key": "chart",
  "tr": "Analiz",
  "en": "Analytics",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M4 13h1.2000000000000002a2 2 0 0 1 2 2v4.5a2 2 0 0 1 -2 2h-1.2000000000000002a2 2 0 0 1 -2 -2v-4.5a2 2 0 0 1 2 -2ZM11.4 8h1.2000000000000002a2 2 0 0 1 2 2v9.5a2 2 0 0 1 -2 2h-1.2000000000000002a2 2 0 0 1 -2 -2v-9.5a2 2 0 0 1 2 -2ZM18.8 2.5h1.2000000000000002a2 2 0 0 1 2 2v15a2 2 0 0 1 -2 2h-1.2000000000000002a2 2 0 0 1 -2 -2v-15a2 2 0 0 1 2 -2Z\"/></svg>",
  "off": null
 },
 {
  "key": "rocket",
  "tr": "Roket",
  "en": "Rocket",
  "group": 9,
  "on": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#000\" stroke=\"none\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill-rule=\"evenodd\"><path d=\"M6 12Q10 2 20 2Q22 2 22 4Q22 14 12 18ZM13.25 8.3a2.45 2.45 0 1 0 4.9 0a2.45 2.45 0 1 0 -4.9 0ZM3 16Q8 15 8 20L2 22Z\"/><path d=\"M9 8Q3 7 1 12H7ZM16 15Q17 21 12 23V17Z\"/></svg>",
  "off": null
 }
];
if(document.documentElement.hasAttribute('data-design')){window.vertexIcons=icons;return}
const tr=document.documentElement.lang==='tr';
const $=id=>document.getElementById(id);
const labels=tr?['Tümü','Menü','Gezinme','Araçlar','İşlemler','Ayarlar','Günlük','İletişim','Kişisel','Teknoloji']:['All','Menu','Navigation','Tools','Actions','Settings','Everyday','Communication','Personal','Technology'];
const name=i=>tr?i.tr:i.en;
const img=svg=>{const node=new Image();node.alt='';node.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);return node};
const theme=document.documentElement;
try{theme.dataset.theme=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark')}catch{}
function toggleIcon(){
 const light=theme.dataset.theme==='light';
 $('theme').replaceChildren(img(icons.find(i=>i.key===(light?'moon':'sun')).on));
 $('theme').setAttribute('aria-label',light?(tr?'Koyu tema':'Dark mode'):(tr?'Açık tema':'Light mode'));
}
toggleIcon();
$('theme').onclick=()=>{theme.dataset.theme=theme.dataset.theme==='light'?'dark':'light';toggleIcon()};
const dialog=document.querySelector('dialog');
let category=0,filled=true,results=[],index=0;
function preview(icon){
 const i=icon;
 $('label').textContent=name(i);
 $('pair').replaceChildren(...(i.off?[img(i.off),img(i.on)]:[img(i.on)]));
}
function show(n){
 index=(n+results.length)%results.length;
 const i=results[index];
 $('identifier').textContent=i.key+'.svg';
 $('name').textContent=name(i);
 $('zoom').replaceChildren();
 for(const [svg,caption] of [[i.off,$('outline').textContent],[i.on,i.off?$('solid').textContent:'']]){
  if(!svg)continue;
  const fig=document.createElement('figure'),cap=document.createElement('figcaption');
  fig.append(img(svg));if(caption){cap.textContent=caption;fig.append(cap)}
  $('zoom').append(fig);
 }
 $('counter').textContent=(index+1)+' / '+results.length;
 $('prev').disabled=$('next').disabled=results.length<2;
 if(!dialog.open)dialog.showModal();
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
function render(){
 const query=norm($('search').value.trim());
 results=icons.filter(i=>(!category||i.group===category)&&(filled||i.off)&&norm([i.tr,i.en,i.key].join(' ')).includes(query));
 $('solid').setAttribute('aria-pressed',filled);
 $('outline').setAttribute('aria-pressed',!filled);
 Array.from($('filters').children).forEach((b,n)=>b.setAttribute('aria-pressed',n===category));
 $('grid').replaceChildren();
 if(!results.length){
  const p=document.createElement('p');p.textContent=tr?'Eşleşen ikon yok. Filtreyi veya aramanı değiştir.':'No matching icons. Try a different filter or search.';$('grid').append(p);
 }
 results.forEach((i,n)=>{
  const b=document.createElement('button');b.append(img(filled?i.on:i.off),name(i));
  b.onclick=()=>show(n);b.onmouseenter=b.onfocus=()=>preview(i);
  $('grid').append(b);
 });
 preview(results[0]||icons[0]);
 $('count').textContent=results.length+' / '+icons.length;
}
labels.forEach((s,n)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>{category=n;render()};$('filters').append(b)});
$('solid').onclick=()=>{filled=true;render()};$('outline').onclick=()=>{filled=false;render()};
$('search').oninput=render;$('close').onclick=()=>dialog.close();
$('next').onclick=()=>show(index+1);$('prev').onclick=()=>show(index-1);
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)};
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
render();
})();
