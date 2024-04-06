import React, { useEffect, useState } from "react";
import { GifReader } from 'omggif';

const GifToFrames = () => {
    const [frames, setFrames] = useState([]);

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

    const imageDataToDataURL = (imageData) => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = imageData.width;
        canvas.height = imageData.height;
        context.putImageData(imageData, 0, 0);
        return canvas.toDataURL('image/gif');
    };

    const handleGifUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
    
        const gifFrames = await loadGifFrameList(file);
        setFrames(gifFrames)
    };
    

    return (
        <div>
            <h1 className="text-3xl font-bold underline">
                Gif To Frames
            </h1>
            <h1>Extract Frames from GIF</h1>
            <input type="file" accept=".gif" onChange={handleGifUpload} />
            <div className="flex">
                {frames && frames.map((frame, index) => (
                    <img className="m-2 h-96" key={index} src={`${frame}`} alt={`Frame ${index + 1}`} />
                ))}
            </div>
        </div>
    );
};

export default GifToFrames