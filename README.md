# performance-testing
output on json 
k6 run --out json=output.json file_name
k6 run --summary-export=results.json file_name

# custom metrics
- counter metric -> counter.js
- Gauge Metric:
    - Save the minimun value 
    - Save Max Value
    - Save last value 
- Rate metric: 
    - Save the % of none 0 values 
- Trend Metrics:
    - min and max value
    - Avarage and medium 
    - percentiles