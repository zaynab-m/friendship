#!/bin/sh
# Zet alleen de bestanden die online moeten in de map site/ (dus zonder originelen/).
set -e
cd "$(dirname "$0")/.."
rm -rf site
mkdir site
cp -R index.html data.js css js images robots.txt _headers .nojekyll site/
find site -name .gitkeep -delete
find site -name .DS_Store -delete
echo "Klaar. Sleep de map site/ naar https://app.netlify.com/drop"
