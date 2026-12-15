//make array of all images

//import { readdir } from 'node:fs/promises';
//import { join } from 'node:path';

//async function getAllFiles(dirPath) {
//  const entries = await readdir(dirPath, { recursive: true, withFileTypes: true });
  
//  return entries
//    .filter(entry => entry.isFile())
//    .map(entry => join(entry.parentPath || entry.path, entry.name));
//}
const images = [
  './resources/AI-generated-landscape.jpg',
  './resources/image 4.webp',
  './resources/images (1).jpeg',
  './resources/images.jpeg'
];

function showRandomImage() {
  const imgElement = document.getElementById('randomImage');
  const randomIndex = Math.floor(Math.random() * images.length);
  imgElement.src = images[randomIndex];
}

// Display an image immediately on page load
//showRandomImage();

window.addEventListener("load", () => {
  console.log("Calling showRandomImage")
  showRandomImage();
  document.forms['sheet-form'].elements['rowTest4'].value = document.getElementById("randomIndex");
  console.log("Attempt but I don't know how to use JS")
});
                        
