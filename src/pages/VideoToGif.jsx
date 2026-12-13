import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import { useFFmpeg } from '../utilities/useFFmpeg';
import './VideoToGif.css';

const VideoToGif = () => {
    const { ffmpeg, ready, loading, error: loadError } = useFFmpeg();

    const [videoFile, setVideoFile] = useState(null);
    const [videoFilePath, setVideoFilePath] = useState('');
    const [gifFileOutput, setGifFileOutput] = useState('');
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');

    const handleVideoUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        if (videoFilePath) URL.revokeObjectURL(videoFilePath);
        if (gifFileOutput) URL.revokeObjectURL(gifFileOutput);

        setVideoFile(file);
        setVideoFilePath(URL.createObjectURL(file));
        setGifFileOutput('');
        setError('');
    };

    const processVideo = async () => {
        if (!videoFile || !ready || processing) return;

        try {
            setProcessing(true);
            setError('');

            const engine = ffmpeg.current;

            await engine.writeFile(
                'input.mp4',
                await fetchFile(videoFile)
            );

            await engine.exec([
                '-y',
                '-i', 'input.mp4',
                '-filter_complex',
                'fps=12,scale=480:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse',
                '-loop', '0',
                'output.gif'
            ]);

            const data = await engine.readFile('output.gif');

            const blob = new Blob([data], {
                type: 'image/gif'
            });

            const outputUrl = URL.createObjectURL(blob);

            if (gifFileOutput) URL.revokeObjectURL(gifFileOutput);

            setGifFileOutput(outputUrl);

            await engine.deleteFile('input.mp4');
            await engine.deleteFile('output.gif');

        } catch (err) {
            console.error('Error processing video:', err);
            setError('No se pudo convertir el video. Comprueba que el archivo sea compatible.');
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="editor-page">
            <section className="editor-header">
                <span className="editor-eyebrow">CONVERSOR MULTIMEDIA</span>
                <h1>Video <span>a GIF</span></h1>
                <p>Transforma tus videos en animaciones GIF y llévalas donde quieras.</p>
            </section>

            <section className="editor-workspace">
                <div className="editor-panel video-converter-panel">

                    <div className="panel-heading">
                        <div>
                            <h2>Convertir video</h2>
                            <p>Selecciona un video para comenzar.</p>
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
                                <h3>Selecciona tu video</h3>
                                <p>Elige un archivo de video desde tu dispositivo.</p>
                                <input
                                    type="file"
                                    accept="video/*"
                                    onChange={handleVideoUpload}
                                    disabled={!ready}
                                />
                            </div>

                            {videoFilePath && (
                                <div className="video-workspace">
                                    <div className="video-preview-section">
                                        <div className="video-section-heading">
                                            <h3>Video original</h3>
                                            <span>{videoFile.name}</span>
                                        </div>

                                        <video
                                            className="original-video"
                                            src={videoFilePath}
                                            controls
                                        />
                                    </div>

                                    <div className="conversion-action">
                                        <div className="conversion-icon">→</div>

                                        <div>
                                            <h3>Listo para convertir</h3>
                                            <p>Genera una animación GIF a partir de tu video.</p>
                                        </div>

                                        <button
                                            className="download-button convert-button"
                                            onClick={processVideo}
                                            disabled={processing || !ready}
                                        >
                                            {processing ? 'Convirtiendo...' : 'Convertir a GIF'}
                                            {!processing && <span>→</span>}
                                        </button>
                                    </div>

                                    {gifFileOutput && (
                                        <div className="gif-result-section">
                                            <div className="panel-heading">
                                                <div>
                                                    <h2>GIF generado</h2>
                                                    <p>Tu animación está lista.</p>
                                                </div>
                                                <span className="result-status">COMPLETADO</span>
                                            </div>

                                            <div className="gif-output-preview">
                                                <img src={gifFileOutput} alt="GIF resultante" />
                                            </div>

                                            <a
                                                className="download-button"
                                                href={gifFileOutput}
                                                download={`${videoFile.name.replace(/\.[^/.]+$/, '')}.gif`}
                                            >
                                                <span>↓</span>
                                                Descargar GIF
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

export default VideoToGif;
