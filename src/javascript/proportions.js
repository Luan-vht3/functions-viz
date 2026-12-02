// ======================================================
// Helpers
// ======================================================

function sieve(limit) {
    const isPrime = new Uint8Array(limit + 1);
    isPrime.fill(1);
    isPrime[0] = 0;
    isPrime[1] = 0;

    for (let p = 2; p * p <= limit; p++) {
        if (!isPrime[p]) continue;
        for (let k = p * p; k <= limit; k += p)
            isPrime[k] = 0;
    }
    return isPrime;
}

function isPrimePower(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    
    let p = 1;
    for (let d = 2; d <= n; d++) {
        if (n % d === 0) {
            p = d;
            break;
        }
    }

    let n_ = n;
    while (n_ % p === 0) n_ /= p;

    return n_ === 1;
}

// ======================================================
// Sequence definition
// ======================================================

const sequence = {
    valueAt(n) {
        let count = 0;
        for (let k = 2; k <= n+1; k++) {
            if (isPrimePower(k))
                count++;
        }
        return count / n;
    }
};


// ======================================================
// Compute visible range
// ======================================================

function computeRange(start, end) {
    const primes = sieve(end + 1);

    let pi = 0;
    for (let i = 2; i < start; i++) if (primes[i]) pi++;

    const x = [];
    const y = [];
    for (let n = start; n <= end; n++) {
        if (primes[n + 1]) pi++;
        x.push(n);
        y.push(pi / n);

    }
    return { x, y };
}


// ======================================================
// Initial plot
// ======================================================

const dataRange = computeRange(1000);

const trace = [
    {
        x: dataRange.x,
        y: dataRange.y,
        mode: 'markers',
        type: 'scattergl',
        marker: { color: '#547bfb', size: 2, opacity: 0.8 },
    }
];

const layout = {
    title: 'Prime Density',
    paper_bgcolor: "#111",
    plot_bgcolor: "#111",
    font: { color: "#ddd" },
        
    xaxis: { title: 'n' },
    yaxis: { title: 'π(n+1)/n' },

    hovermode: 'closest',
    dragmode: 'pan',
};

const config = {
    responsive: true,
    scrollZoom: true,
    displaylogo: false,
    displayModeBar: true,
};

//Plotly.newPlot('plot', trace, layout, config);

const plot = document.getElementById("plot");

plot.on("plotly_relayout", function(event) {
    if (event["xaxis.range[0]"] === undefined) return;
    const xmin = Math.floor(event["xaxis.range[0]"]);
    const xmax = Math.ceil(event["xaxis.range[1]"]);
    
    const data = computeRange(xmin, xmax);

    Plotly.react(plot, [{
        x: data.x,
        y: data.y,
        mode: "markers",
        type: "scattergl",
        marker: {
            color: "#547bfb",
            size: 2,
            opacity: 0.8
        }
    }], layout, config);

});