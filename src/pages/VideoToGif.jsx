import { useEffect, useState } from 'react';
import { createFFmpeg, fetchFile } from "@ffmpeg/ffmpeg";

const VideoToGif = () => {

    const [ready, setReady] = useState(false);
    const [videoFilePath, setVideoFilePath] = useState(undefined);
    const [videoFileName, setVideoFileName] = useState(undefined);
    const [gifFileOutput, setGifFileOutput] = useState(undefined);

    const ffmpeg = createFFmpeg({ log: true });

    const load = async () => {
        await ffmpeg.load();
        setReady(true)
    }

    useEffect(() => {
        load()
    }, [])

    const processVideo = async () => {
        await ffmpeg.load();
        console.log('FFmpeg loaded!');

        const outputName = videoFileName.replace(/\.[^/.]+$/, ".gif")

        console.log(`Processing video ${outputName}...`)
        ffmpeg.run(
            "-y",
            "-i", videoFileName,
            "-strict", "-2",
            "-an",
            "-b:v", "32M",
            outputName
        )

        const data = ffmpeg.FS("readFile", outputName)
        const outputUrl = URL.createObjectURL(data)
        console.log(outputUrl)
        setGifFileOutput(outputUrl)

    }

    const handleVideoUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
    
        setVideoFilePath(URL.createObjectURL(file))
        setVideoFileName(file.name)

        console.log(file)
    };

    return (
        <>
            <h1 className="text-3xl font-bold underline">
                Video to gif
            </h1>
            { ready ?
            <>
                <input type="file" accept=".mp4" onChange={handleVideoUpload} />
                <div className='flex justify-center'>
                    { videoFilePath && 
                        <>
                            <div className="flex" style={{ flexDirection:'column' }}>
                                <video className="flex" src={videoFilePath} controls>
                                    Tu navegador no admite el elemento <code>video</code>.
                                </video>
                            </div>
                            <div className='flex'>
                                <button onClick={processVideo}>Convertir</button>
                            </div>
                            <div className='flex' style={{ flexDirection: 'column' }}>
                                <img src='/placeholder.png'></img>
                            </div>
                        </>
                    }
                </div>
            </> :
            <div>
                Cargando...
            </div>
            }
        </>
    )
}

export default VideoToGif