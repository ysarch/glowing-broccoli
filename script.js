//make array of all images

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

  const img = document.getElementById("randomImage");
  const imgsrc = img.getAttribute('src');
  const scriptURL = 'https://script.google.com/macros/s/AKfycbx_4z5_WG3QxdN9oeYkho9Se5411GigdsrwGG-z83C19d4W6foOHWjSzvIZnZMh39W39A/exec';
  const form = document.getElementById('sheet-form');
  const sendStatus = document.getElementById('status');

  form.addEventListener('submit', e => {
    e.preventDefault();
    sendStatus.textContent = "Sending...";

    //console.log(imgsrc);
    document.getElementById("imageTracking").value = imgsrc; 
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    //document.getElementById("dataForPrint").textContent = JSON.stringify(data, null, 2);
    //console.log(data);
    

    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
      .then(response => {
        
        sendStatus.textContent = "Submitted successfully!";
        form.reset();
      })
      .catch(error => {
        sendStatus.textContent = "Error submitting form.";
        console.error('Error!', error.message);
      });
  });
});

