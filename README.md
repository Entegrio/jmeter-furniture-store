##Report
The report stored in ![Performance_Testing_Report.docx](Performance_Testing_Report.docx)

##Practical Task

1. Install JMeter on your laptop

2. Deploy the application locally with Docker following the instruction https://git.epam.com/epm-perf/performance-testing-essentials

3. Create JMeter script for the application based on the next block-scheme:

![A scheme of the test plan](project-scheme.png)

JMeter script requirements:

            * Use flows branching according to scenario.
            * Name of requests: not too long, meaningful, start with number <scenario number>_<step number>, be mindful about sort order (start with “01”, not “1”).
            * Parametrization (csv test data): put all pre-defined parameter (usernames, search queries, data to operate with in a csv file.
            * Use all required test plan elements (Listeners, Timers, HTTP Cookie Manager, HTTP Header Manager, Cache Manager etc.)
            * JMeter folder structure: csv files in separate folder, relative path from .jmx file location
            * Put reusable logic in module controllers.
            * Parameterize what is needed (as a minimum: everything that is different for 2 runs of the same user)
            * Use jsr223 if you need custom logic
            * Use assertions for at least key user actions
            * Set up proper think timers, use flow control action to wrap timer
            * Embedded static resources: think about should you use them or not, combine with proper caching strategy
            * Use parallel controller if needed


4. Run capacity backend test and define saturation point. Measure resource utilization during the test with the help of Performance Monitor tool.
5. Run response time test for 30 minutes with number of users equals 80% of saturation point. Measure resources utilization during the test with the help of Performance Monitor tool.
6. (Optional) Run stability test for at least an hour, 2-3+ hours are preferable with number of users equals 80% of saturation point. Measure resources utilization during the test with the help of Performance Monitor tool.
7. Prepare performance test report based on conducted tests

 

Report should contains:

            * Follow structure as described in learning materials
            * Contains information about all conducted tests with description of main performance metrics (response times, throughput, virtual users, errors, etc.)
            * Screenshots of monitoring (CPU, memory, other metrics)
            * HTML reports should be attached to the main report
            * Scripts should be attached to the report

