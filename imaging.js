//make array of all images

import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

async function getAllFiles(dirPath) {
  const entries = await readdir(dirPath, { recursive: true, withFileTypes: true });
  
  return entries
    .filter(entry => entry.isFile())
    .map(entry => join(entry.parentPath || entry.path, entry.name));
}
const images = await getAllFiles('glowing-broccoli./resources');
console.log(images);
//random image
function showRandomImage() {
  const imgElement = document.getElementById('randomImage');
  const randomIndex = Math.floor(Math.random() * images.length);
  imgElement.src = images[randomIndex];
}

showRandomImage();
