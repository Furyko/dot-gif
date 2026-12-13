import React, { useEffect, useState } from "react";
import GIF from 'gif.js';
import GifWorker from '../utilities/gif.worker.js';
import './FramesToGif.css'
import Dropzone from '../components/Dropzone';

const FramesToGif = () => {
    const [previewImages, setPreviewImages] = useState([]);
    const [imagenes, setImagenes] = useState([]);
    const [gifURL, setGifURL] = useState('');
    const [delay, setDelay] = useState(1000);
    const [hSize, setHSize] = useState(400);
    const [vSize, setVSize] = useState(400);
    const [fileName, setFileName] = useState('dot-gif');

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
        <div className="editor-page">
            <section className="editor-header">
                <span className="editor-eyebrow">CREADOR DE ANIMACIONES</span>
                <h1>Imágenes <span>a GIF</span></h1>
                <p>Combina tus imágenes, organiza los fotogramas y crea tu propia animación.</p>
            </section>

            <section className="editor-workspace">

                <div className="editor-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Fotogramas</h2>
                            <p>Organiza las imágenes de tu animación.</p>
                        </div>
                        <span className="frames-counter">{imagenes.length} imágenes</span>
                    </div>

                    <Dropzone
                        accept="image/*"
                        multiple={true}
                        onFiles={(files) => handleImageUpload({
                            target: { files }
                        })}
                        title="Agrega tus imágenes"
                        description="Arrastra las imágenes que quieras convertir en GIF"
                    />

                    {
                        previewImages &&
                        <div className="frames-list">
                            { previewImages.length > 0 &&
                                <div className="frames-list-heading">
                                    <span>Tus imágenes</span>
                                    <span>Arrastra el orden usando los controles</span>
                                </div>
                            }

                            <div className="frames-grid">
                                { previewImages.map((img, key) => 
                                    <div className="frame-item" key={key}>
                                        <div className="frame-image-container">
                                            <img className="frame-image" src={img}/>
                                            <span className="frame-index">{String(key + 1).padStart(2, '0')}</span>
                                        </div>
                                        <div className="frame-controls">
                                            <button className="frame-control-button" onClick={() => moveToLeft(key)}>{'←'}</button>
                                            <button className="frame-control-button delete" onClick={() => deleteFile(key)}>×</button>
                                            <button className="frame-control-button" onClick={() => moveToRight(key)}>{'→'}</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    }
                </div>

                { gifURL && 
                    <div className="editor-panel result-panel">
                        <div className="panel-heading">
                            <div>
                                <h2>Resultado</h2>
                                <p>Tu animación está lista para descargar.</p>
                            </div>
                            <span className="result-status">GIF GENERADO</span>
                        </div>

                        <div className="gif-preview-container">
                            <img src={ gifURL } className="gif-preview" alt="GIF resultante" />
                        </div>

                        <div className="gif-settings">
                            <h3>Configuración de exportación</h3>

                            <div className="settings-grid">
                                <label className="setting-field">
                                    <span>Duración entre frames (ms)</span>
                                    <input type="number" placeholder="Delay" value={delay} onChange={updateDelay}/>
                                </label>

                                <label className="setting-field">
                                    <span>Alto (px)</span>
                                    <input type="number" placeholder="Alto" value={vSize} onChange={updateVSize}/>
                                </label>

                                <label className="setting-field">
                                    <span>Ancho (px)</span>
                                    <input type="number" placeholder="Ancho" value={hSize} onChange={updateHSize}/>
                                </label>

                                <label className="setting-field full-width">
                                    <span>Nombre del archivo</span>
                                    <input type="text" placeholder="Nombre del archivo" value={fileName} onChange={updateFileName}/>
                                </label>
                            </div>

                            <a className="download-button" href={ gifURL } download={(fileName != '' ? fileName : 'dot-gif')}>
                                <span>↓</span>
                                Descargar GIF
                            </a>
                        </div>
                    </div> 
                }

            </section>
        </div>
    )

}

export default FramesToGif