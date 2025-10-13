import { loadCSV } from './load_data.js';
import { SCALES, COLORS, createSVGContainer, DEFAULT_SVG } from './shared_constants.js';

// JavaScript code for the bar chart (energy consumption for 55inch TVs)

// Function to create bar chart
function createBarChart(data) {
    const { svg, g, innerWidth, innerHeight } = createSVGContainer('#bar-body', DEFAULT_SVG);

    const xScale = d3.scaleBand()
        .domain(data.map(d => d.Screen_Tech))
        .range([0, innerWidth])
        .padding(0.1);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => +d['Mean(Labelled energy consumption (kWh/year))'])])
        .range([innerHeight, 0]);

    g.selectAll('rect')
        .data(data)
        .join('rect')
        .attr('x', d => xScale(d.Screen_Tech))
        .attr('y', d => yScale(+d['Mean(Labelled energy consumption (kWh/year))']))
        .attr('width', d => xScale.bandwidth())
        .attr('height', d => innerHeight - yScale(+d['Mean(Labelled energy consumption (kWh/year))']))
        .attr('fill', '#FFDD11');

    g.append('g')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(d3.axisBottom(xScale));
    g.append('text')
        .attr('class', 'axis-label')
        .attr('x', innerWidth / 2)
        .attr('y', innerHeight + 34)
        .attr('text-anchor', 'middle')
        .text('Screen Technology');
    g.append('g')
        .call(d3.axisLeft(yScale));
    g.append('text')
        .attr('class', 'axis-label')
        .attr('transform', `translate(-36,${innerHeight / 2}) rotate(-90)`)
        .attr('text-anchor', 'middle')
        .text('Mean energy (kWh/year)');
}

// Load data and call createBarChart
loadCSV('data/Ex5_TV_energy_55inchtv_byScreenType.csv').then(data => {
    createBarChart(data);
});
