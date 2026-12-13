import { useEffect, useRef, useState } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';

const CORE_URL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';

export const useFFmpeg = () => {
    const ffmpegRef = useRef(null);

    const [ready, setReady] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let mounted = true;

        const load = async () => {
            try {
                const ffmpeg = new FFmpeg();
                ffmpegRef.current = ffmpeg;

                await ffmpeg.load({
                    coreURL: await toBlobURL(
                        `${CORE_URL}/ffmpeg-core.js`,
                        'text/javascript'
                    ),
                    wasmURL: await toBlobURL(
                        `${CORE_URL}/ffmpeg-core.wasm`,
                        'application/wasm'
                    )
                });

                if (mounted) {
                    setReady(true);
                }
            } catch (err) {
                console.error('Error loading FFmpeg:', err);

                if (mounted) {
                    setError(
                        'No se pudo cargar el motor de conversión. Comprueba tu conexión e intenta nuevamente.'
                    );
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        load();

        return () => {
            mounted = false;
        };
    }, []);

    return {
        ffmpeg: ffmpegRef,
        ready,
        loading,
        error
    };
};
