import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import { useFFmpeg } from '../utilities/useFFmpeg';
import './GifToVideo.css';

const GifToVideo = () => {
    const { ffmpeg, ready, loading, error: loadError } = useFFmpeg();

    const [gifFile, setGifFile] = useState(null);
    const [gifFilePath, setGifFilePath] = useState('');
    const [videoFileOutput, setVideoFileOutput] = useState('');
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');

    const handleGifUpload = (event) => {
        const file = event.target.files[0];

        if (!file) return;

        if (gifFilePath) URL.revokeObjectURL(gifFilePath);
        if (videoFileOutput) URL.revokeObjectURL(videoFileOutput);

        setGifFile(file);
        setGifFilePath(URL.createObjectURL(file));
        setVideoFileOutput('');
        setError('');
    };

    const processGif = async () => {
        if (!gifFile || !ready || processing) return;

        try {
            setProcessing(true);
            setError('');

            const engine = ffmpeg.current;

            await engine.writeFile(
                'input.gif',
                await fetchFile(gifFile)
            );

            await engine.exec([
                '-y',
                '-i', 'input.gif',
                '-an',
                '-vf', 'fps=25,scale=trunc(iw/2)*2:trunc(ih/2)*2:flags=lanczos,format=yuv420p',
                '-c:v', 'libx264',
                '-movflags', '+faststart',
                'output.mp4'
            ]);

            const data = await engine.readFile('output.mp4');

            const blob = new Blob([data], {
                type: 'video/mp4'
            });

            const outputUrl = URL.createObjectURL(blob);

            if (videoFileOutput) URL.revokeObjectURL(videoFileOutput);

            setVideoFileOutput(outputUrl);

            await engine.deleteFile('input.gif');
            await engine.deleteFile('output.mp4');

        } catch (err) {
            console.error('Error processing GIF:', err);
            setError('No se pudo convertir el GIF. Comprueba que el archivo sea válido e intenta nuevamente.');
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="editor-page">
            <section className="editor-header">
                <span className="editor-eyebrow">CONVERSOR MULTIMEDIA</span>
                <h1>GIF <span>a video</span></h1>
                <p>Convierte tus animaciones GIF en videos MP4 listos para compartir.</p>
            </section>

            <section className="editor-workspace">
                <div className="editor-panel gif-video-panel">

                    <div className="panel-heading">
                        <div>
                            <h2>Convertir GIF</h2>
                            <p>Selecciona una animación GIF para comenzar.</p>
                        </div>

                        <span className={`ffmpeg-status ${ready ? 'loaded' : 'loading'}`}>
                            <span></span>
                            {ready ? 'MOTOR LISTO' : loading ? 'CARGANDO MOTOR' : 'ERROR'}
                        </span>
                    </div>

                    {loading ? (
                        <div className="ffmpeg-loading">
                            <div className="loading-spinner"></div>
                            <h3>Preparando el motor de conversión</h3>
                            <p>Esto puede tardar unos instantes la primera vez.</p>
                        </div>
                    ) : (
                        <>
                            <div className="upload-area">
                                <div className="upload-icon">↑</div>
                                <h3>Selecciona tu GIF</h3>
                                <p>Elige una animación GIF desde tu dispositivo.</p>
                                <input
                                    type="file"
                                    accept="image/gif,.gif"
                                    onChange={handleGifUpload}
                                    disabled={!ready}
                                />
                            </div>

                            {gifFilePath && (
                                <div className="gif-video-workspace">
                                    <div className="gif-video-source">
                                        <div className="video-section-heading">
                                            <h3>GIF original</h3>
                                            <span>{gifFile.name}</span>
                                        </div>

                                        <div className="gif-video-preview">
                                            <img
                                                src={gifFilePath}
                                                alt="GIF original"
                                            />
                                        </div>
                                    </div>

                                    <div className="conversion-action">
                                        <div className="conversion-icon">→</div>

                                        <div>
                                            <h3>Listo para convertir</h3>
                                            <p>Transforma tu animación en un video MP4.</p>
                                        </div>

                                        <button
                                            className="download-button convert-button"
                                            onClick={processGif}
                                            disabled={processing || !ready}
                                        >
                                            {processing ? 'Convirtiendo...' : 'Convertir a MP4'}
                                            {!processing && <span>→</span>}
                                        </button>
                                    </div>

                                    {videoFileOutput && (
                                        <div className="gif-video-result">
                                            <div className="panel-heading">
                                                <div>
                                                    <h2>Video generado</h2>
                                                    <p>Tu archivo MP4 está listo.</p>
                                                </div>
                                                <span className="result-status">COMPLETADO</span>
                                            </div>

                                            <div className="gif-video-output-preview">
                                                <video
                                                    src={videoFileOutput}
                                                    controls
                                                    loop
                                                />
                                            </div>

                                            <a
                                                className="download-button"
                                                href={videoFileOutput}
                                                download={`${gifFile.name.replace(/\.gif$/i, '')}.mp4`}
                                            >
                                                <span>↓</span>
                                                Descargar MP4
                                            </a>
                                        </div>
                                    )}
                                </div>
                            )}
                        </>
                    )}

                    {(error || loadError) && (
                        <div className="video-error">
                            <span>!</span>
                            {error || loadError}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default GifToVideo;
