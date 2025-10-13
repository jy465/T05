// Scales helper functions
function createLinearScale(domain, range) {
    return d3.scaleLinear().domain(domain).range(range);
}

function createOrdinalScale(domain, range) {
    return d3.scaleOrdinal().domain(domain).range(range);
}

// Exporting scale functions
export { createLinearScale, createOrdinalScale };