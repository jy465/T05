// Legend generator for categorical color scales
function createLegend(colorScale, categories, selector = '#legend') {
    const container = d3.select(selector);
    if (container.empty()) return;
    const legend = container.selectAll('.legend-item')
        .data(categories)
        .join('div')
        .attr('class', 'legend-item');

    legend.selectAll('.legend-color').data(d => [d]).join('span')
        .attr('class', 'legend-color')
        .style('background-color', d => colorScale(d));

    legend.selectAll('.legend-label').data(d => [d]).join('span')
        .attr('class', 'legend-label')
        .text(d => d);
}

// Exporting the legend function
export { createLegend };