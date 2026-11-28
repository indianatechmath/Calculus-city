# Calculus City

Choose Derivatives or Antiderivatives and select a line. Each question allows three tries. Read the worked solution after a correct answer or the third miss. Earn 30, 20 or 10 XP for solving on the first, second or third try. Progress is browser-local. Private browsing or moving the files can affect saved progress.

## Practice offline

Extract Calculus-City.zip and open index.html in a desktop browser. Keep the extracted files together. On the hosted site, wait for “Ready for offline practice” before disconnecting. Reopen the same address in the same browser. Clearing browser data removes the cached edition.

## Publish on GitHub Pages

Place index.html, style.css, questions.js, app.js, city.js, city.webmanifest, icon.svg, sw.js and Calculus-City.zip at the root of your repository. In Settings → Pages, choose deployment from a branch, select your branch and /(root), and save. Open the URL GitHub provides and try a question. The site uses relative paths.

After changes, rebuild the ZIP with the runtime files (exclude the ZIP itself), bump the cache version in sw.js and publish the updated files together. Existing tabs finish on the previous release until closed.

## Check the questions

Run `node check.cjs` from the project folder. The check enumerates all templates and coefficients and numerically differentiates each expression on its domain. It also compares the choices pairwise, comparing derivatives for antiderivative choices.
