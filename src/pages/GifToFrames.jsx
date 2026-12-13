import React, { useState } from "react";
import { GifReader } from 'omggif';
import './GifToFrames.css';
import Dropzone from '../components/Dropzone';
import JSZip from 'jszip';

const GifToFrames = () => {
    const [ frames, setFrames ] = useState([]);
    const [ gifUrl, setGifUrl ] = useState(undefined);
    const [ isPreviewAnimated, setIsPreviewAnimated ] = useState(false);

    const loadGifFrameList = async (file) => {
        const blob = new Blob([file], { type: 'image/gif' });
        const arrayBuffer = await blob.arrayBuffer();
        const intArray = new Uint8Array(arrayBuffer);
    
        const reader = new GifReader(intArray);
    
        const info = reader.frameInfo(0);
    
        return new Array(reader.numFrames()).fill(0).map((_, k) => {
            const image = new ImageData(info.width, info.height);
    
            reader.decodeAndBlitFrameRGBA(k, image.data);
    
            const img = imageDataToDataURL(image)
            return img
        });
    }

    const createGifUrl = async (file) => {
        const reader = new FileReader()

        reader.onload = () => {
            setGifUrl(reader.result)
        }

        reader.readAsDataURL(file)
    }

    const imageDataToDataURL = (imageData) => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = imageData.width;
        canvas.height = imageData.height;
        context.putImageData(imageData, 0, 0);
        return canvas.toDataURL('image/gif');
    };

    const handleGifUpload = async (file) => {
        if (!file) return;

        const gifFrames = await loadGifFrameList(file);
        setFrames(gifFrames);

        createGifUrl(file);
    };

    const downloadAllFrames = async () => {
        if (!frames.length) return;

        const zip = new JSZip();

        // Obtener el nombre original del GIF
        const input = document.querySelector('input[type="file"]');
        const originalName = input?.files?.[0]?.name || 'gif';

        // Eliminar la extensión .gif
        const gifName = originalName.replace(/\.gif$/i, '');

        frames.forEach((frame, index) => {
            // Convertir Data URL a Blob
            const base64 = frame.split(',')[1];
            const binary = atob(base64);

            const bytes = new Uint8Array(binary.length);

            for (let i = 0; i < binary.length; i++) {
                bytes[i] = binary.charCodeAt(i);
            }

            const blob = new Blob([bytes], {
                type: 'image/png'
            });

            // Nombre: archivo-001.png, archivo-002.png...
            const frameNumber = String(index + 1).padStart(3, '0');

            zip.file(`${gifName}-${frameNumber}.png`, blob);
        });

        // Generar ZIP
        const content = await zip.generateAsync({
            type: 'blob'
        });

        // Descargar
        const url = URL.createObjectURL(content);

        const link = document.createElement('a');
        link.href = url;
        link.download = `${gifName}-frames.zip`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };
    
    return (
        <div className="editor-page">
            <section className="editor-header">
                <span className="editor-eyebrow">EXTRACTOR DE FOTOGRAMAS</span>
                <h1>GIF <span>a imágenes</span></h1>
                <p>Extrae cada fotograma de una animación y visualízalos individualmente.</p>
            </section>

            <section className="editor-workspace">

                <div className="editor-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Archivo GIF</h2>
                            <p>Selecciona una animación para extraer sus fotogramas.</p>
                        </div>
                    </div>

                    <Dropzone
                        accept="image/gif,.gif"
                        onFiles={(files) => handleGifUpload(files[0])}
                        title="Selecciona tu GIF"
                        description="Arrastra tu GIF aquí o haz clic para buscarlo"
                    />

                    { gifUrl &&
                        <div className="gif-source-preview">
                            <div className="source-preview-image">
                                <img className="source-gif-image" src={(isPreviewAnimated ? gifUrl : frames[0])}/>
                            </div>

                            <label className="animation-toggle">
                                <input type="checkbox" checked={isPreviewAnimated} onChange={() => setIsPreviewAnimated(!isPreviewAnimated)}/>
                                <span className="toggle-slider"></span>
                                <span>Reproducir animación original</span>
                            </label>
                        </div>
                    }
                </div>

                { frames.length > 0 &&
                    <div className="editor-panel extracted-panel">
                        <div className="panel-heading">
                            <div>
                                <h2>Fotogramas extraídos</h2>
                                <p>Estos son los fotogramas individuales de tu GIF.</p>
                            </div>
                            <span className="frames-counter">{frames.length} frames</span>
                        </div>

                        <div className="extracted-frames-grid">
                            { frames.map((frame, index) => (
                                <div className="extracted-frame-item" key={index}>
                                    <div className="extracted-frame-image">
                                        <img key={index} src={`${frame}`} alt={`Frame ${index + 1}`} />
                                    </div>
                                    <span>Fotograma {String(index + 1).padStart(2, '0')}</span>
                                </div>
                            ))}
                        </div>

                        <div className="extraction-footer">
                            <p>Se han extraído {frames.length} fotogramas de tu animación.</p>
                            <button
                                className="download-button"
                                onClick={downloadAllFrames}
                            >
                                ↓ Descargar todo (.ZIP)
                            </button>
                        </div>
                    </div>
                }

            </section>
        </div>
    );

};

export default GifToFrames