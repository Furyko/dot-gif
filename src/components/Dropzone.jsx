import { useRef, useState } from 'react';
import './Dropzone.css';

const Dropzone = ({
    accept = '*',
    multiple = false,
    onFiles,
    title = 'Arrastra tus archivos aquí',
    description = 'O haz clic para seleccionarlos',
    disabled = false
}) => {
    const inputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState('');

    const validateFiles = (files) => {
        const accepted = accept.split(',').map(type => type.trim().toLowerCase());

        return files.filter(file => {
            return accepted.some(type => {
                if (type === '*') return true;

                if (type.startsWith('.')) {
                    return file.name.toLowerCase().endsWith(type);
                }

                if (type.endsWith('/*')) {
                    return file.type.startsWith(type.slice(0, -1));
                }

                return file.type === type;
            });
        });
    };

    const processFiles = (fileList) => {
        if (disabled) return;

        const files = Array.from(fileList);

        if (!files.length) return;

        const validFiles = validateFiles(files);

        if (!validFiles.length) {
            setError('El formato de archivo no es compatible.');
            return;
        }

        if (validFiles.length !== files.length) {
            setError('Algunos archivos fueron ignorados por su formato.');
        } else {
            setError('');
        }

        onFiles(multiple ? validFiles : [validFiles[0]]);
        
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);

        processFiles(event.dataTransfer.files);
    };

    const handleDragOver = (event) => {
        event.preventDefault();

        if (!disabled) {
            setIsDragging(true);
        }
    };

    const handleDragLeave = (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsDragging(false);
        }
    };

    return (
        <div
            className={`dropzone ${isDragging ? 'dragging' : ''} ${disabled ? 'disabled' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !disabled && inputRef.current?.click()}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    if (!disabled) inputRef.current?.click();
                }
            }}
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-disabled={disabled}
        >
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                multiple={multiple}
                disabled={disabled}
                onChange={(event) => processFiles(event.target.files)}
                onClick={(event) => event.stopPropagation()}
                hidden
            />

            <div className="dropzone-icon">
                {isDragging ? '↓' : '↑'}
            </div>

            <h3>{isDragging ? 'Suelta tus archivos aquí' : title}</h3>

            <p>{description}</p>

            <span className="dropzone-formats">
                {accept === '*'
                    ? 'Todos los archivos'
                    : accept.split(',').join(' · ')}
            </span>

            {error && (
                <span className="dropzone-error">
                    {error}
                </span>
            )}
        </div>
    );
};

export default Dropzone;
