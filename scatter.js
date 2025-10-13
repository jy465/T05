import { loadCSV } from './load_data.js';
import { SCALES, COLORS, createSVGContainer, DEFAULT_SVG } from './shared_constants.js';

// JavaScript code for the scatter plot (energy consumption vs star rating)

// Function to create scatter plot
function createScatterPlot(data) {
    const { svg, g, innerWidth, innerHeight } = createSVGContainer('#scatter-body', DEFAULT_SVG);

    const xScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => +d.star2)])
        .range([0, innerWidth]);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => +d.energy_consumpt)])
        .range([innerHeight, 0]);

    g.selectAll('circle')
        .data(data)
        .join('circle')
        .attr('cx', d => xScale(+d.star2))
        .attr('cy', d => yScale(+d.energy_consumpt))
        .attr('r', 4)
        .attr('fill', COLORS['Gold']);

    g.append('g')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(d3.axisBottom(xScale));

    // x-axis label
    g.append('text')
        .attr('class', 'axis-label')
        .attr('x', innerWidth / 2)
        .attr('y', innerHeight + 34)
        .attr('text-anchor', 'middle')
        .text('Star Rating');

    g.append('g')
        .call(d3.axisLeft(yScale));

    // y-axis label
    g.append('text')
        .attr('class', 'axis-label')
        .attr('transform', `translate(-36,${innerHeight / 2}) rotate(-90)`)
        .attr('text-anchor', 'middle')
        .text('Energy consumption (kWh)');
}

// Load data and call createScatterPlot
loadCSV('data/Ex5_TV_energy.csv').then(data => {
    createScatterPlot(data);
});
