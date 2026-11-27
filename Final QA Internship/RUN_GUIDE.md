# Postman + JMeter Run Guide

Everything here is a starting point. The results, screenshots and report numbers must come from YOUR runs.
You will be asked to explain each request, assertion and setting, so read each one before you run it.

## Keep your API key private
- Get your own free key at https://app.reqres.in
- Put it only in Postman's **Current value** for `apiKey`, and in the JMeter command line (`-JapiKey=...`).
- Never commit it. Do not screenshot it. The files in this folder contain no key.
- Free keys have a daily request limit (check your account page). Postman, Playwright API tests and JMeter all use that same limit, so run each sparingly.

## Part A - Postman (Task 5)
1. Postman -> Import -> select `postman/reqres-api-collection.json` and `postman/reqres-environment.json`.
2. Select the "ReqRes Environment" (top right) and paste your key into `apiKey` (Current value).
3. **Explore first.** Open each request, click Send, and read the response body, status, and Headers tab. Compare with the "Tests" tab.
4. Expected results were written from the ReqRes docs, not from live runs. If a response differs from what a test expects, find out why:
   the API changed, your key or limit caused it, or the expectation was wrong. Fix the expectation only after you understand the real behaviour,
   and note it in the report.
5. Run everything: Collections -> ReqRes API Tests -> Run -> choose the environment -> Run. Screenshot the summary into `evidence/postman/`.
   (Command line alternative: `npx newman run postman/reqres-api-collection.json -e postman/reqres-environment.json --env-var apiKey=YOUR_KEY`)
6. The collection has one cleanup request at the end (DELETE Record) that removes the record the earlier POST created.
7. Export the final collection again if you change anything, and fill in `documentation/api-testing/API_Test_Report_TEMPLATE.docx`.

## Part B - JMeter (Task 6)
1. Install Java, then Apache JMeter (https://jmeter.apache.org/download_jmeter.cgi). Start it with `bin/jmeter` (or `jmeter.bat`).
2. File -> Open -> `jmeter/performance-test.jmx`. Click through every element and make sure you can explain it:
   Thread Group (users, ramp-up, duration), HTTP Request Defaults, Header Manager (x-api-key), the HTTP Request, the two assertions, the timer, the listeners.
3. This file was generated without JMeter, so check it first with a tiny smoke run (1 user, 5 seconds):
   `jmeter -n -t jmeter/performance-test.jmx -JapiKey=YOUR_KEY -Jusers=1 -Jrampup=1 -Jduration=5 -l jmeter/results/smoke.jtl`
   Open the .jtl or the GUI Summary Report and confirm status 200 and no assertion failures. If something is off, fix it in the GUI and save.
4. The real run (about 25 requests, run it once):
   `jmeter -n -t jmeter/performance-test.jmx -JapiKey=YOUR_KEY -l jmeter/results/results.jtl -e -o jmeter/results/html-report`
   (The `html-report` folder must not exist beforehand.)
5. Open `jmeter/results/html-report/index.html`. Take Average, Min, Max, Throughput and Error % from the Statistics table.
6. Fill in `documentation/performance-testing/Performance_Test_Report_TEMPLATE.docx` with those real numbers and your own observations.
7. Keep the test small. Do not raise users or duration against the public ReqRes service.
