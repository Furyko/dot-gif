import React, { useEffect, useState } from "react";
import GIF from 'gif.js';
import GifWorker from '../utilities/gif.worker.js';
import './FramesToGif.css'

const FramesToGif = () => {
    const [previewImages, setPreviewImages] = useState([]);
    const [imagenes, setImagenes] = useState([]);
    const [gifURL, setGifURL] = useState('');
    const [delay, setDelay] = useState(1000);
    const [hSize, setHSize] = useState(400);
    const [vSize, setVSize] = useState(400);
    const [fileName, setFileName] = useState('gif-dot-handler-anim');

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
                const imagenRedimensionada = redimensionarImagen(imagen, hSize, vSize);
                gif.addFrame(imagenRedimensionada, { delay: delay });
            }

            gif.on('finished', function(blob) {
                const url = URL.createObjectURL(blob);
                setGifURL(url);
                console.log("Cargado!")
            });

            gif.render();
        }

        if (imagenes.length > 0) cargarImagenesYAgregarAGif();
    }, [imagenes, delay, hSize, vSize])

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

    // Función para redimensionar una imagen
    function redimensionarImagen(imagen, nuevoAncho, nuevoAlto) {
        const canvas = document.createElement('canvas');
        canvas.width = nuevoAncho;
        canvas.height = nuevoAlto;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(imagen, 0, 0, nuevoAncho, nuevoAlto);
        return canvas;
    }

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

    const updateDelay = (e) => {
        const value = e.target.value
        setDelay(value)
    }

    const updateHSize = (e) => {
        const value = e.target.value
        setHSize(value)
    }

    const updateVSize = (e) => {
        const value = e.target.value
        setVSize(value)
    }

    const updateFileName = (e) => {
        const value = e.target.value
        setFileName(value)
    }

    const deleteFile = (key) => {
        console.log(key, imagenes[key])

        const newImagesArray = imagenes.filter((img, index) => index != key)
        const newPreviewArray = previewImages.filter((img, index) => index != key)

        setImagenes(newImagesArray)
        setPreviewImages(newPreviewArray)

        if (!newImagesArray.length > 0) setGifURL(undefined)
    }

    const moveToLeft = (key) => {
        if (key <= 0) return
        const objectivePosition = key - 1
        console.log(`Se moverá a la posicion ${objectivePosition}`)
        moveArrayElement(key, key-1)
    }

    const moveToRight = (key) => {
        if (key >= imagenes.length - 1) return
        console.log(`Se moverá a la posicion ${key + 1}`)
        moveArrayElement(key, key+1)
    }

    function moveArrayElement(oldIndex, newIndex) {
        if (newIndex >= previewImages.length) {
            var k = newIndex - previewImages.length + 1;
            while (k--) {
                previewImages.push(undefined);
            }
        }
        previewImages.splice(newIndex, 0, previewImages.splice(oldIndex, 1)[0]);
        setPreviewImages(previewImages)

        const imagenesCopy = [...imagenes]
        console.log("imagenesCopy",imagenesCopy)

        if (newIndex >= imagenesCopy.length) {
            var k = newIndex - imagenesCopy.length + 1;
            while (k--) {
                imagenesCopy.push(undefined);
            }
        }
        imagenesCopy.splice(newIndex, 0, imagenesCopy.splice(oldIndex, 1)[0]);
        setImagenes(imagenesCopy)
    };

    return (
        <>
            <h1 className="text-3xl font-bold underline">
                Frames to Gif
            </h1>
            {
                previewImages &&
                <div>
                    <ul>
                        <li className="flex justify-center">
                            { previewImages.map((img, key) => 
                                <div className="overflow-hidden" key={key}>
                                    <img className="h-60 p-2" src={img}/>
                                    <div className="flex justify-center">
                                        <button className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700" onClick={() => moveToLeft(key)}>{'<'}</button>
                                        <button className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700" onClick={() => deleteFile(key)}>X</button>
                                        <button className="rounded-lg border-2 border-transparent py-2.5 px-5 text-base font-medium bg-neutral-900 cursor-pointer transition " onClick={() => moveToRight(key)}>{'>'}</button>
                                    </div>
                                </div>
                            )}
                        </li>
                    </ul>
                </div>
            }
            <input type="file" multiple onChange={ handleImageUpload } />
            { gifURL && 
                <div style={{display:"flex", justifyContent: "center"}}>
                    <div style={{flexDirection:"column"}}>
                        <img src={ gifURL } className="gif-preview" alt="GIF resultante" />
                    </div>
                    <div style={{display:"flex",flexDirection:"column"}}>
                        <input type="number" placeholder="Delay" value={delay} onChange={updateDelay}/>
                        <input type="number" placeholder="Alto" value={vSize} onChange={updateVSize}/>
                        <input type="number" placeholder="Ancho" value={hSize} onChange={updateHSize}/>
                        <input type="text" placeholder="Nombre del archivo" value={fileName} onChange={updateFileName}/>
                        <a href={ gifURL } download={(fileName != '' ? fileName : 'gif-dot-handler-anim')}>
                            Descargar GIF
                        </a>
                    </div>
                </div> 
            }
        </>
    )
}

export default FramesToGif