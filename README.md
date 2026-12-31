# Tiara Bisrina portfolio

Plain HTML, CSS and one small script. No build step, no framework, no dependencies.

## Run it locally
From this folder: `npx serve` or `python3 -m http.server`, then open the address it prints.

## Deploy on Vercel
From this folder:

    npx vercel          # preview link, check this first
    npx vercel --prod   # live link

If Vercel asks: Framework preset = Other. Build command and output directory = empty.
Or push the folder to a Git repository and import it at vercel.com/new with the same settings.

## Files
| File | What it is |
|---|---|
| index.html | Home |
| about.html | About, with the photo gallery |
| eiger-reseller.html, my-super-indo.html, ckg.html, buku-kia.html | Case studies |
| css/style.css | All styles. Colours and fonts are variables at the top; breakpoints at 1180px and 800px |
| js/main.js | Mobile menu, output carousels, photo gallery |
| img/, fonts/ | Images and self-hosted fonts |
| files/Tiara_Bisrina_CV.pdf | The file behind every "Resume" link |

## Still to do
1. **CV:** the PDF in `files/` is the old one. After the first deploy, send Tiara the live link. She adds it to the new CV. Then replace the PDF, keep the same file name, and deploy again.
2. **WhatsApp:** the link is commented out in the footer of all six pages. Add the number and remove the comment marks, or delete the comment.

## Please keep
- **Access is limited.** Every page has `<meta name="robots" content="noindex, nofollow">` because some client work may only be shared directly. Do not remove it, and do not add the site to a sitemap.
- **Photos:** faces and client screens are hidden in the image files themselves. Do not swap in the originals.

## Add a photo to the gallery
Save it as a JPG, about 1400 x 1042 px, in `img/`. Then copy one `<li>` inside `.gallery` in `about.html` and change the file name, the alt text and the place. The script counts the photos by itself.
