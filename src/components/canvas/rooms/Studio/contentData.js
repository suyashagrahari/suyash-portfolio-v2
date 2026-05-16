/**
 * Studio Content Data
 *
 * This file contains all content items for the Studio monitor tower.
 * Each item will be displayed on a monitor in the tower.
 *
 * Platforms: 'subhsandesh', 'drawflow', 'featured'
 */

export const PLATFORM_CONFIG = {
    subhsandesh: {
        color: '#FF6B6B',
        accentColor: '#FF5252',
        icon: '🎉',
        label: 'Subhsandesh',
        shape: 'monitor',
    },
    drawflow: {
        color: '#4ECDC4',
        accentColor: '#45B7AF',
        icon: '🎨',
        label: 'DrawFlow',
        shape: 'tv',
    },
    featured: {
        color: '#FFD93D',
        accentColor: '#FFC107',
        icon: '⭐',
        label: 'Featured',
        shape: 'monitor',
    },
};

// Content data featuring Subhsandesh and DrawFlow projects
const RAW_CONTENT_DATA = [
    // ============ SUBHSANDESH TEMPLATES ============
    {
        id: 'ss-001',
        platform: 'subhsandesh',
        title: 'Holi Rangotsav Celebration',
        description: 'Create vibrant Holi celebration pages with colors, music playlists, photos and heartfelt wishes for friends and family.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: 'https://subhsandesh.in/holi',
        date: '2026-01-01',
    },
    {
        id: 'ss-002',
        platform: 'subhsandesh',
        title: 'Eid Mubarak Wishes',
        description: 'Design elegant Eid greeting pages with blessings, family photos and personalized AI-generated messages.',
        thumbnail: null,
        url: 'https://subhsandesh.in/eid-mubarak',
        date: '2026-01-01',
    },
    {
        id: 'ss-003',
        platform: 'subhsandesh',
        title: 'Wedding Celebration Page',
        description: 'Build beautiful digital wedding invitations with countdown timers, playlists, galleries and guest blessings.',
        thumbnail: null,
        url: 'https://subhsandesh.in/christian-wedding-2',
        date: '2026-01-01',
    },
    {
        id: 'ss-004',
        platform: 'subhsandesh',
        title: 'Anniversary Memories',
        description: 'Turn anniversaries into unforgettable digital experiences with music, memories and emotional messages.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'ss-005',
        platform: 'subhsandesh',
        title: 'Birthday Surprise Page',
        description: 'Create personalized birthday pages with photos, playlists, countdowns and AI-crafted wishes.',
        thumbnail: null,
        url: 'https://subhsandesh.in/birthday-gf',
        date: '2026-01-01',
    },
    {
        id: 'ss-006',
        platform: 'subhsandesh',
        title: 'Valentine Love Story',
        description: 'Express love through romantic digital pages with memories, music and emotional messages.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'ss-007',
        platform: 'subhsandesh',
        title: 'Love & Appreciation',
        description: 'Celebrate relationships with customized digital pages built around appreciation and emotions.',
        thumbnail: null,
        url: 'https://subhsandesh.in/darling',
        date: '2026-01-01',
    },
    {
        id: 'ss-008',
        platform: 'subhsandesh',
        title: 'Sorry & Forgiveness',
        description: 'Create heartfelt apology pages designed to reconnect, rebuild trust and express emotions.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'ss-009',
        platform: 'subhsandesh',
        title: 'Miss You Memories',
        description: 'Send emotional digital pages to loved ones with memories, songs and personal messages.',
        thumbnail: null,
        url: 'https://subhsandesh.in/',
        date: '2026-01-01',
    },

    // ============ DRAWFLOW ============
    {
        id: 'df-001',
        platform: 'drawflow',
        title: 'Collaborative Whiteboard',
        description: 'Real-time collaborative canvas for brainstorming, architecture diagrams and visual planning.',
        frontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp',
        thumbnail: null,
        url: 'https://drawflow.in',
        date: '2026-01-01',
    },
    {
        id: 'df-002',
        platform: 'drawflow',
        title: 'Flowchart Builder',
        description: 'Create interactive flowcharts and system diagrams with drag-and-drop editing.',
        frontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp',
        thumbnail: null,
        url: 'https://drawflow.in',
        date: '2026-01-01',
    },
    {
        id: 'df-003',
        platform: 'drawflow',
        title: 'Excalidraw Alternative',
        description: 'Free collaborative diagramming platform offering premium features without subscriptions.',
        thumbnail: null,
        url: 'https://drawflow.in',
        date: '2026-01-01',
    },

    // ============ FEATURED BUILDS ============
    {
        id: 'feat-001',
        platform: 'featured',
        title: 'AI Celebration Engine',
        description: 'Built AI-powered message generation for personalized wishes in multiple Indian languages.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'feat-002',
        platform: 'featured',
        title: 'Live Collaboration Infrastructure',
        description: 'Implemented real-time synchronization using WebSockets powering collaborative experiences.',
        thumbnail: null,
        url: 'https://drawflow.in',
        date: '2026-01-01',
    },
    {
        id: 'feat-003',
        platform: 'featured',
        title: 'Emotion-driven Digital Experiences',
        description: 'Designed products blending storytelling, music and memories into immersive user experiences.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },

    // ============ MORE SUBHSANDESH TEMPLATES ============
    {
        id: 'ss-010',
        platform: 'subhsandesh',
        title: 'Diwali Festival of Lights',
        description: 'Celebrate the festival of lights with stunning Diwali greeting pages featuring rangoli, diyas and festive wishes.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'ss-011',
        platform: 'subhsandesh',
        title: 'Raksha Bandhan Special',
        description: 'Honor sibling bonds with beautiful Rakhi celebration pages featuring memories and heartfelt messages.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'ss-012',
        platform: 'subhsandesh',
        title: 'Ganesh Chaturthi Celebration',
        description: 'Create divine Ganesh Chaturthi pages with prayers, aarti playlists and festive decorations.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'ss-013',
        platform: 'subhsandesh',
        title: 'New Year Wishes',
        description: 'Welcome the new year with countdown pages featuring resolutions, memories and aspirations.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'ss-014',
        platform: 'subhsandesh',
        title: 'Graduation Celebration',
        description: 'Celebrate academic achievements with personalized graduation pages featuring photos and messages.',
        thumbnail: null,
        url: 'https://subhsandesh.in/',
        date: '2026-01-01',
    },
    {
        id: 'ss-015',
        platform: 'subhsandesh',
        title: 'Baby Announcement',
        description: 'Share the joy of new arrivals with adorable baby announcement pages.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },

    // ============ MORE DRAWFLOW FEATURES ============
    {
        id: 'df-004',
        platform: 'drawflow',
        title: 'Mind Mapping Tool',
        description: 'Create beautiful mind maps and brainstorming diagrams with intuitive node-based interface.',
        thumbnail: null,
        url: 'https://drawflow.in',
        date: '2026-01-01',
    },
    {
        id: 'df-005',
        platform: 'drawflow',
        title: 'Workflow Automation',
        description: 'Design and automate complex workflows visually with drag-and-drop simplicity.',
        thumbnail: null,
        url: 'https://drawflow.in',
        date: '2026-01-01',
    },
    {
        id: 'df-006',
        platform: 'drawflow',
        title: 'Database Schema Designer',
        description: 'Visualize and design database schemas with entity-relationship diagrams.',
        thumbnail: null,
        url: 'https://drawflow.in',
        date: '2026-01-01',
    },

    // ============ MORE FEATURED BUILDS ============
    {
        id: 'feat-004',
        platform: 'featured',
        title: 'Multi-language Support',
        description: 'Seamless support for Hindi, English, Marathi and other Indian languages in all templates.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'feat-005',
        platform: 'featured',
        title: 'Music Integration',
        description: 'Integrated music playlists and audio experiences to enhance emotional connections.',
        thumbnail: null,
        url: 'https://subhsandesh.in',
        date: '2026-01-01',
    },
    {
        id: 'feat-006',
        platform: 'featured',
        title: 'Real-time Canvas Sync',
        description: 'Built infrastructure for instant synchronization across multiple users on shared canvases.',
        thumbnail: null,
        url: 'https://drawflow.in',
        date: '2026-01-01',
    },
];

const subhsandeshTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const subhsandeshPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const drawflowTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego.webp', '/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const drawflowPaintedTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const featuredTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const featuredPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];

let ssIdx = 0, dfIdx = 0, featIdx = 0;
let ssPIdx = 0, dfPIdx = 0, featPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'subhsandesh' ? subhsandeshTextures[ssIdx++ % subhsandeshTextures.length] :
                item.platform === 'drawflow' ? drawflowTextures[dfIdx++ % drawflowTextures.length] :
                    featuredTextures[featIdx++ % featuredTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'subhsandesh' ? subhsandeshPaintedTextures[ssPIdx++ % subhsandeshPaintedTextures.length] :
                item.platform === 'drawflow' ? drawflowPaintedTextures[dfPIdx++ % drawflowPaintedTextures.length] :
                    featuredPaintedTextures[featPIdx++ % featuredPaintedTextures.length]
        )
    };
});

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
