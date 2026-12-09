let rossy=[];


Papa.parse("data/WA_Fn-UseC_-HR-Employee-Attrition.csv", {

    download: true,

    header: true,
 
    complete: function(results) {

         rossy = results.data;

   
        buildCorrelationMatrix(rossy);
        // buildDashboard(departmentCdata);

    }

  
});

function correlation(x, y) {
    const n = x.length;

    const meanX = x.reduce((a, b) => a + b, 0) / n;
    const meanY = y.reduce((a, b) => a + b, 0) / n;

    let numerator = 0;
    let sumSqX = 0;
    let sumSqY = 0;

    for (let i = 0; i < n; i++) {
        const dx = x[i] - meanX;
        const dy = y[i] - meanY;

        numerator += dx * dy;
        sumSqX += dx * dx;
        sumSqY += dy * dy;
    }

    return numerator / Math.sqrt(sumSqX * sumSqY);
}

const metrics = {
    Attrition: row => row.Attrition === "Yes" ? 1 : 0,
    Income: row => +row.MonthlyIncome,
    Age: row => +row.Age,
    "Total yrs": row => +row.TotalWorkingYears,
    "Yrs company": row => +row.YearsAtCompany,
    "Yrs role": row => +row.YearsInCurrentRole,
    "Since promo": row => +row.YearsSinceLastPromotion,
    "Job sat": row => +row.JobSatisfaction,
    "WLB": row => +row.WorkLifeBalance
};

function buildCorrelationMatrix(data) {

    const names = Object.keys(metrics);

    const matrix = {};

    names.forEach(rowMetric => {

        matrix[rowMetric] = {};

        const x = data.map(metrics[rowMetric]);

        names.forEach(colMetric => {

            const y = data.map(metrics[colMetric]);

            matrix[rowMetric][colMetric] =
                correlation(x, y);
        });
    });

    return matrix;
}

const matrix = buildCorrelationMatrix(data);

console.log(matrix);

function correlationColor(v) {

    const opacity = Math.abs(v);

    if (v > 0) {
        return `rgba(220,53,69,${opacity})`;
    }

    return `rgba(13,110,253,${opacity})`;
}

function renderCorrelationMatrix(matrix) {

    const names = Object.keys(matrix);

    let html = `
        <table class="corr-table">
            <thead>
                <tr>
                    <th></th>
                    ${names.map(n => `<th>${n}</th>`).join("")}
                </tr>
            </thead>
            <tbody>
    `;

    names.forEach(row => {

        html += `<tr>`;
        html += `<th>${row}</th>`;

        names.forEach(col => {

            const value = matrix[row][col];

            html += `
                <td
                    style="
                        background:${correlationColor(value)};
                    "
                >
                    ${value.toFixed(2)}
                </td>
            `;
        });

        html += `</tr>`;

    });

    html += `
            </tbody>
        </table>
    `;

    document.getElementById('corrMatrix').innerHTML = html;
}

renderCorrelationMatrix(matrix);

const attritionCorrelations =
    Object.entries(matrix["Attrition"])
          .filter(([k]) => k !== "Attrition")
          .sort((a,b) => Math.abs(b[1]) - Math.abs(a[1]));

console.log(
    "Top Drivers of Attrition:",
    attritionCorrelations.slice(0,5)
);