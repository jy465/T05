import { SCALES, COLORS, createSVGContainer, DEFAULT_SVG } from './shared_constants.js';

// JavaScript code for the donut chart (energy consumption for different screen technologies)

// Function to create donut chart
function createDonutChart(data) {
    const { svg, g, innerWidth, innerHeight } = createSVGContainer('#donut-body', DEFAULT_SVG);

    const radius = Math.min(innerWidth, innerHeight) / 2;
    const center = { x: innerWidth / 2, y: innerHeight / 2 };
    const group = g.append('g').attr('transform', `translate(${center.x},${center.y})`);


    // Easily editable color mapping for each arc
    const ARC_COLORS = {
        LCD: "#FFD500",
        LED: "#FFE761",
        OLED: "#FFF394"
    };

    const pie = d3.pie()
        .value(d => d['Mean(Labelled energy consumption (kWh/year))']);

    const arc = d3.arc()
        .startAngle(d => d.startAngle)
        .endAngle(d => d.endAngle)
        .innerRadius(radius * 0.45)
        .outerRadius(radius)
        .padAngle(0.02)
        .cornerRadius(6);

    const chartData = data;


    const arcGroups = group.selectAll('.arc')
        .data(pie(chartData))
        .join('g')
        .attr('class', 'arc');

    arcGroups.append('path')
        .attr('d', arc)
        .attr('fill', d => ARC_COLORS[d.data.Screen_Tech] || '#ccc');

    // Add label at centroid of each arc
    arcGroups.append('text')
        .attr('transform', d => `translate(${arc.centroid(d)})`)
        .attr('text-anchor', 'middle')
        .attr('alignment-baseline', 'middle')
        .attr('fill', '#000000ff')
        .attr('font-size', '1rem')
        .attr('font-weight', 600)
        .text(d => d.data.Screen_Tech);
}

// Define the loadData function
function loadData(filePath) {
    return d3.csv(filePath);
}

// Load data and call createDonutChart
loadData('data/Ex5_TV_energy_55inchtv_byScreenType.csv').then(data => {
    createDonutChart(data);
});
