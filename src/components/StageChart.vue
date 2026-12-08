<script>
import Chart from 'chart.js/auto'
import { toSeconds, formatSeconds } from '@/helpers/time'

/**
 * Line chart of the times on one stage. The x-axis is the attempt number
 * (Run 1, Run 2, ...), so every stage is measured the same way.
 */
export default {
    props: {
        results: { type: Array, required: true },
        selectedStage: { type: String, default: null }
    },
    computed: {
        /**
         * Results for the selected stage in the order they were driven: by date,
         * then by when they were saved (createdAt) for runs on the same day.
         */
        stageResults() {
            return this.results
                .filter(r => r.stage === this.selectedStage)
                .sort((a, b) =>
                    (a.date || "").localeCompare(b.date || "") ||
                    (a.createdAt || "").localeCompare(b.createdAt || ""));
        },
        /** True when there is something to draw. */
        hasData() {
            return this.stageResults.length > 0;
        }
    },
    watch: {
        stageResults: {
            handler() { this.draw(); },
            flush: "post"
        }
    },
    /** Draw once the canvas exists. */
    mounted() {
        this.draw();
    },
    /** Release the chart's resources. */
    beforeUnmount() {
        if (this.chart) this.chart.destroy();
    },
    methods: {
        /** Builds the chart the first time, then just updates its data. */
        draw() {
            if (!this.hasData) return;

            const brandColor = getComputedStyle(document.documentElement)
                .getPropertyValue('--brand-primary').trim();
            // x-axis = attempt number: the first run on this stage is Run 1
            const labels = this.stageResults.map((r, i) => "Run " + (i + 1));
            const times = this.stageResults.map(r => toSeconds(r.time));
            const styles = this.stageResults.map(r => (r.pb ? "star" : "circle"));
            const radii = this.stageResults.map(r => (r.pb ? 9 : 4));

            // this.chart is deliberately not in data(), so Vue doesn't wrap it in a reactive proxy
            if (this.chart) {
                const dataset = this.chart.data.datasets[0];
                this.chart.data.labels = labels;
                dataset.data = times;
                dataset.pointStyle = styles;
                dataset.pointRadius = radii;
                this.chart.options.plugins.title.text = this.selectedStage;
                this.chart.update();
                return;
            }

            this.chart = new Chart(this.$refs.canvas, {
                type: "line",
                data: {
                    labels,
                    datasets: [{
                        label: "Time",
                        data: times,
                        borderColor: brandColor,
                        backgroundColor: brandColor,
                        pointStyle: styles,
                        pointRadius: radii,
                        tension: 0.2
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { display: false },
                        title: { display: true, text: this.selectedStage },
                        tooltip: {
                            callbacks: {
                                title: items => "Run " + (items[0].dataIndex + 1),
                                label: context => formatSeconds(context.parsed.y),
                                // the date moved off the axis, so it lives in the tooltip now
                                afterLabel: context => {
                                    const r = this.stageResults[context.dataIndex];
                                    if (!r) return [];
                                    return [
                                        "Date: " + (r.date || "–"),
                                        "Conditions: " + (r.conditions || "–")
                                    ];
                                }
                            }
                        }
                    },
                    scales: {
                        x: { title: { display: true, text: "Attempt" } },
                        y: {
                            ticks: { callback: value => formatSeconds(value) }
                        }
                    }
                }
            });
        }
    }
}

</script>

<template>
    <div>
        <p v-if="!selectedStage" class="text-center text-muted py-5">
            Select a stage from the list to see your times.
        </p>
        <p v-else-if="!hasData" class="text-center text-muted py-5">
            No results for this stage yet.
        </p>
        <div v-show="hasData">
            <canvas ref="canvas" role="img" aria-label="Line chart of race times for the selected stage, by attempt number"></canvas>
        </div>
    </div>
</template>