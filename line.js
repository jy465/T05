import { loadCSV } from './load_data.js';
import { SCALES, COLORS, createSVGContainer, DEFAULT_SVG } from './shared_constants.js';

// JavaScript code for the line chart (spot power prices from 1998 to 2024)

// Define the width variable
const width = 800; // Set the width for the line chart

// Define the height of the chart
const height = 400;

// Function to create line chart
function createLineChart() {
    loadCSV('data/Ex5_ARE_Spot_Prices.csv').then(data => {
        // Filter out invalid data points
        data = data.filter(d => !isNaN(d.price) && d.date);

        // Parse year as date object (Jan 1st of each year)
        data.forEach(d => { d.dateObj = new Date(+d.date, 0, 1); });

        // Create svg container using shared helper
    const { svg, g, innerWidth, innerHeight } = createSVGContainer('#line-body', DEFAULT_SVG);

        // Set scales and create line
        const xScale = d3.scaleTime()
            .domain(d3.extent(data, d => d.dateObj))
            .range([0, innerWidth]);
        const yScale = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.price)])
            .range([innerHeight, 0]);

        const line = d3.line()
            .x(d => xScale(d.dateObj))
            .y(d => yScale(d.price));

        g.append('path')
            .datum(data)
            .attr('d', line)
            .attr('fill', 'none')
            .attr('stroke', '#C49102')
            .attr('stroke-width', 2);

        // show dots for each data point
        g.selectAll('.dot')
            .data(data)
            .join('circle')
            .attr('class', 'dot')
            .attr('cx', d => xScale(d.dateObj))
            .attr('cy', d => yScale(d.price))
            .attr('r', 3)
            .attr('fill', '#000000ff');

        // Add axes inside group
        g.append('g')
            .attr('transform', `translate(0,${innerHeight})`)
            .call(d3.axisBottom(xScale).ticks(8).tickFormat(d3.timeFormat('%Y')));
        // x label
        g.append('text')
            .attr('class', 'axis-label')
            .attr('x', innerWidth / 2)
            .attr('y', innerHeight + 34)
            .attr('text-anchor', 'middle')
            .text('Year');
        g.append('g')
            .call(d3.axisLeft(yScale));
        g.append('text')
            .attr('class', 'axis-label')
            .attr('transform', `translate(-36,${innerHeight / 2}) rotate(-90)`)
            .attr('text-anchor', 'middle')
            .text('Average price ($/MWh)');
    });
}

// Call the function to create the line chart
createLineChart();
