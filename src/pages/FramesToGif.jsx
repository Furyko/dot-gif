import React, { useEffect, useState } from "react";
import GIF from 'gif.js';
import GifWorker from '../utilities/gif.worker.js';
import './FramesToGif.css'

const FramesToGif = () => {
    const [previewImages, setPreviewImages] = useState([]);
    const [imagenes, setImagenes] = useState([]);
    const [gifURL, setGifURL] = useState('');

    // Crear un nuevo objeto GIF
    const workerBlob = new Blob([GifWorker], {
        type: "application/javascript"
      });

    const gif = new GIF({
        workers: 2,
        workerScript: URL.createObjectURL(workerBlob),
        quality: 10
    });

    useEffect(() => {
        // Función para cargar imágenes y agregarlas al objeto GIF
        async function cargarImagenesYAgregarAGif() {
            for (const file of imagenes) {
                const imagen = await cargarImagen(file);
                const imagenRedimensionada = redimensionarImagen(imagen, 200, 200);
                gif.addFrame(imagenRedimensionada, { delay: 1000 });
            }

            gif.on('finished', function(blob) {
                const url = URL.createObjectURL(blob);
                setGifURL(url);
            });

            gif.render();
        }

        if (imagenes.length > 0) cargarImagenesYAgregarAGif();
    }, [imagenes])

    // Función para manejar la carga de archivos de imagen
    function handleImageUpload(event) {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        const imagenesArray = Array.from(files);
        setImagenes([...imagenes, ...imagenesArray]);

        // Agregar imagenes para previsualizar
        let previewImagesList = [...previewImages]
        imagenesArray.forEach((image) => {
            const img = URL.createObjectURL(image);
            previewImagesList = [...previewImagesList, img]
        })
        setPreviewImages(previewImagesList)
    }

    // Función para redimensionar una imagen
    function redimensionarImagen(imagen, nuevoAncho, nuevoAlto) {
        const canvas = document.createElement('canvas');
        canvas.width = nuevoAncho;
        canvas.height = nuevoAlto;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(imagen, 0, 0, nuevoAncho, nuevoAlto);
        return canvas;
    }

    // Función para cargar una imagen desde un archivo
    function cargarImagen(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = function(event) {
                const img = new Image();
                img.onload = function() {
                    resolve(img);
                };
                img.src = event.target.result;
            };
            reader.onerror = function(error) {
                reject(error);
            };
            reader.readAsDataURL(file);
        });
    }

    return (
        <>
            <h1 className="text-3xl font-bold underline">
                Frames to Gif
            </h1>
            {
                previewImages &&
                <div className="imgs-preview-container">
                    <ul>
                        <li className="imgs-preview-li">
                            { previewImages.map((img, key) => <img className="imgs-preview" src={img} key={key}/>) }
                        </li>
                    </ul>
                </div>
            }
            <input type="file" multiple onChange={ handleImageUpload } />
            { gifURL && <img src={ gifURL } className="gif-preview" alt="GIF resultante" /> }
            { gifURL && (
                <a href={ gifURL } download="mi_animacion.gif">
                    Descargar GIF
                </a>
            )}
        </>
    )
}

export default FramesToGif