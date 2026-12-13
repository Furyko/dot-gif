import { useEffect, useState } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';

let ffmpegInstance = null;
let loadPromise = null;

const loadFFmpeg = async () => {
    if (ffmpegInstance) {
        return ffmpegInstance;
    }

    if (loadPromise) {
        return loadPromise;
    }

    loadPromise = (async () => {
        const ffmpeg = new FFmpeg();

        const base = `${import.meta.env.BASE_URL}ffmpeg/`;

        console.log('[FFmpeg] Cargando archivos locales...');

        const coreURL = await toBlobURL(
            `${base}ffmpeg-core.js`,
            'text/javascript'
        );

        const wasmURL = await toBlobURL(
            `${base}ffmpeg-core.wasm`,
            'application/wasm'
        );

        console.log('[FFmpeg] Inicializando WebAssembly...');

        await ffmpeg.load({
            coreURL,
            wasmURL
        });

        ffmpegInstance = ffmpeg;

        console.log('[FFmpeg] Motor listo.');

        return ffmpeg;
    })();

    try {
        return await loadPromise;
    } catch (error) {
        loadPromise = null;
        ffmpegInstance = null;

        console.error('[FFmpeg] Error:', error);

        throw error;
    }
};

export const useFFmpeg = () => {
    const [ffmpeg, setFFmpeg] = useState(ffmpegInstance);
    const [ready, setReady] = useState(!!ffmpegInstance);
    const [loading, setLoading] = useState(!ffmpegInstance);
    const [error, setError] = useState('');

    useEffect(() => {
        let mounted = true;

        loadFFmpeg()
            .then(engine => {
                if (!mounted) return;

                setFFmpeg(engine);
                setReady(true);
            })
            .catch(err => {
                if (!mounted) return;

                setError(err.message || 'Error al cargar FFmpeg.');
            })
            .finally(() => {
                if (mounted) {
                    setLoading(false);
                }
            });

        return () => {
            mounted = false;
        };
    }, []);

    return {
        ffmpeg: { current: ffmpeg },
        ready,
        loading,
        error
    };
};
