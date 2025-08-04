const axios = require('axios');

// Configura tus credenciales de Cloudinary
const cloudinaryCloudName = 'TU_CLOUD_NAME';
const cloudinaryApiKey = 'TU_API_KEY';
const cloudinaryApiSecret = 'TU_API_SECRET';

// Carpeta específica de la que deseas obtener las imágenes
const folderName = 'nombre_de_la_carpeta';

// Endpoint de búsqueda de Cloudinary
const cloudinarySearchEndpoint = `https://api.cloudinary.com/v1_1/${cloudinaryCloudName}/resources/image/upload`;

// Realizar la petición a la API de Cloudinary
axios.get(cloudinarySearchEndpoint, {
    params: {
        api_key: cloudinaryApiKey,
        api_secret: cloudinaryApiSecret,
        prefix: folderName, // Filtrar por el nombre de la carpeta
        type: 'upload' // Solo obtener imágenes subidas
    }
})
    .then(response => {
        // Manejar la respuesta de la API
        const images = response.data.resources;
        images.forEach(image => {
            console.log(image.secure_url); // Imprimir la URL de cada imagen encontrada
        });
    })
    .catch(error => {
        // Manejar errores
        console.error('Error al obtener las imágenes:', error);
    });
