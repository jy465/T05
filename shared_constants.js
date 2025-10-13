// Constants
const COLORS = {
    'Gold': '#DAA520ff',
    'Plasma': '#0000ff'
};

// Scales
const SCALES = {
    colorScale: d3.scaleOrdinal().domain(['LED', 'LCD', 'Plasma']).range(Object.values(COLORS)),
    xScale: d3.scaleLinear(),
    yScale: d3.scaleLinear()
};

// Default SVG container settings
const DEFAULT_SVG = {
    width: 800,
    height: 400,
    margin: { top: 20, right: 20, bottom: 40, left: 50 }
};

/**
 * Helper to create an SVG container with an inner group (g) translated by margins.
 * Returns { svg, g, innerWidth, innerHeight }
 */
function createSVGContainer(selector, options = {}) {
    const cfg = Object.assign({}, DEFAULT_SVG, options);
    const { width, height, margin } = cfg;
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const svg = d3.select(selector)
        .selectAll('svg')
        .data([null])
        .join('svg')
        // make responsive: SVG fills parent but uses a viewBox matching the internal coordinate system
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('preserveAspectRatio', 'xMidYMid meet');

    const g = svg.selectAll('.chart-inner')
        .data([null])
        .join('g')
        .attr('class', 'chart-inner')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    return { svg, g, innerWidth, innerHeight };
}

// Page layout presets for arranging multiple charts
const LAYOUT = {
    columns: 2,       // number of columns in the grid
    gap: 20,          // gap between chart containers (px)
    containerSelector: 'body' // default parent to compute available width from
};

/**
 * Compute a chart size based on the container width and layout presets.
 * Returns { width, height }
 */
function getChartSize(containerSelector = null, options = {}) {
    const opts = Object.assign({}, { columns: LAYOUT.columns, gap: LAYOUT.gap, aspect: 16/9 }, options);
    let containerWidth = computeContainerWidth(containerSelector || LAYOUT.containerSelector);
    // compute per-chart width
    const chartWidth = Math.max(200, Math.floor((containerWidth - (opts.columns - 1) * opts.gap) / opts.columns));
    const chartHeight = Math.round(chartWidth / opts.aspect);
    return { width: chartWidth, height: chartHeight };
}

/**
 * Compute the width of a DOM container (selector) in pixels. Falls back to DEFAULT_SVG.width.
 */
function computeContainerWidth(selector) {
    try {
        const node = document.querySelector(selector);
        if (!node) return DEFAULT_SVG.width;
        const rect = node.getBoundingClientRect();
        return Math.max(0, Math.floor(rect.width));
    } catch (e) {
        return DEFAULT_SVG.width;
    }
}

/**
 * Make an SVG responsive: adjust width/height when container resizes.
 * Options: { margin }
 */
function applyResponsiveSizing(svgSelection, options = {}) {
    const margin = options.margin || DEFAULT_SVG.margin;
    const selector = svgSelection.node().parentNode;
    function resize() {
        const w = Math.max(200, Math.floor(selector.getBoundingClientRect().width));
        const h = options.height || Math.round(w * 0.5);
        svgSelection.attr('width', w).attr('height', h);
        // update inner group transform and sizes if present
        const g = svgSelection.select('.chart-inner');
        if (!g.empty()) {
            const innerW = w - margin.left - margin.right;
            const innerH = h - margin.top - margin.bottom;
            g.attr('transform', `translate(${margin.left},${margin.top})`);
            // dispatch a custom event so chart code can re-render axes/paths if needed
            svgSelection.node().dispatchEvent(new CustomEvent('chart:resize', { detail: { innerWidth: innerW, innerHeight: innerH } }));
        }
    }

    // initial
    resize();

    // ResizeObserver if available
    if (window.ResizeObserver) {
        const ro = new ResizeObserver(resize);
        ro.observe(selector);
        return ro; // caller can disconnect if needed
    } else {
        // fallback: window resize
        window.addEventListener('resize', resize);
        return { disconnect: () => window.removeEventListener('resize', resize) };
    }
}


// Data Loaders
const DATA_LOADERS = {
    loadCSV: (filePath) => {
        return d3.csv(filePath).then(data => {
            // Type coercion logic here
            return data;
        });
    }
};

// Exporting constants and functions
export { COLORS, SCALES, DATA_LOADERS, DEFAULT_SVG, createSVGContainer, LAYOUT, getChartSize, computeContainerWidth, applyResponsiveSizing };