import { Link } from 'react-router-dom';

const tools = [
    {
        title: 'Video a GIF',
        description: 'Convierte tus videos favoritos en animaciones GIF de forma sencilla.',
        path: '/video-to-gif',
        icon: '▶',
        category: 'VIDEO TO GIF',
        color: 'purple'
    },
    {
        title: 'Imágenes a GIF',
        description: 'Combina varias imágenes y crea una animación personalizada.',
        path: '/frames-to-gif',
        icon: '▧',
        category: 'IMAGES TO GIF',
        color: 'blue'
    },
    {
        title: 'Extraer fotogramas',
        description: 'Separa un GIF en imágenes individuales y obtén cada fotograma.',
        path: '/gif-to-frames',
        icon: '▤',
        category: 'GIF TO FRAMES',
        color: 'green'
    },
    {
        title: 'GIF a video',
        description: 'Transforma tus GIFs animados en archivos de video.',
        path: '/gif-to-video',
        icon: '◫',
        category: 'GIF TO VIDEO',
        color: 'orange'
    }
];

const HomePage = () => {
    return (
        <div className="homepage">

            <section className="hero">

                <div className="hero-content">

                    <span className="hero-label">
                        <span className="hero-label-dot"></span>
                        TU ESPACIO MULTIMEDIA
                    </span>

                    <h1>
                        Dale vida a tus
                        <span> ideas en movimiento.</span>
                    </h1>

                    <p className="hero-description">
                        Crea, convierte y transforma GIFs.
                        Todas las herramientas que necesitas,
                        en un solo lugar.
                    </p>

                    <Link to="#tools" className="hero-button"
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('tools')?.scrollIntoView({
                                behavior: 'smooth'
                            });
                        }}
                    >
                        Explorar herramientas
                        <span>→</span>
                    </Link>

                </div>

                <div className="hero-visual">

                    <div className="visual-decoration decoration-one"></div>
                    <div className="visual-decoration decoration-two"></div>

                    <div className="visual-card visual-card-main">
                        <div className="visual-card-top">
                            <span className="visual-dot"></span>
                            <span>ANIMATION STUDIO</span>
                            <span>•••</span>
                        </div>

                        <div className="visual-preview">
                            <div className="preview-shape shape-one"></div>
                            <div className="preview-shape shape-two"></div>
                            <div className="preview-shape shape-three"></div>
                        </div>

                        <div className="visual-card-bottom">
                            <span>Creating something amazing</span>
                            <span className="preview-play">▶</span>
                        </div>
                    </div>

                    <div className="floating-tag tag-top">
                        <span>✦</span> GIF CREATOR
                    </div>

                    <div className="floating-tag tag-bottom">
                        <span>↗</span> FRAME BY FRAME
                    </div>

                </div>

            </section>

            <section className="tools-section" id="tools">

                <div className="section-heading">
                    <div>
                        <span className="section-eyebrow">QUÉ PUEDES HACER</span>
                        <h2>Tus herramientas creativas</h2>
                        <p>Elige una herramienta y comienza a trabajar.</p>
                    </div>

                    <span className="tools-counter">04 HERRAMIENTAS</span>
                </div>

                <div className="tools-grid">

                    {tools.map((tool, index) => (
                        <Link
                            to={tool.path}
                            className={`tool-card ${tool.color}`}
                            key={tool.path}
                        >

                            <div className="tool-card-header">
                                <span className="tool-category">
                                    {tool.category}
                                </span>

                                <span className="tool-number">
                                    0{index + 1}
                                </span>
                            </div>

                            <div className="tool-icon">
                                {tool.icon}
                            </div>

                            <div className="tool-card-content">
                                <h3>{tool.title}</h3>
                                <p>{tool.description}</p>
                            </div>

                            <div className="tool-card-footer">
                                <span>Explorar herramienta</span>
                                <span className="tool-arrow">↗</span>
                            </div>

                        </Link>
                    ))}

                </div>

            </section>

            <section className="bottom-banner">
                <div>
                    <span className="section-eyebrow">SIMPLE Y PRÁCTICO</span>
                    <h2>Tu creatividad no tiene formato.</h2>
                    <p>
                        Transforma tus archivos y dales una nueva forma
                        de moverse.
                    </p>
                </div>

                <div className="banner-decoration">GIF.</div>
            </section>

        </div>
    );
};

export default HomePage;
