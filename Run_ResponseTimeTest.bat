@echo off
setlocal

REM ============================================================================
REM JMeter Test Runner Script
REM
REM This script runs a JMeter test plan in non-GUI mode, creates a timestamped
REM folder for the results, and generates an HTML dashboard report.
REM ============================================================================

REM --- Step 1: CONFIGURE YOUR SETTINGS ---

REM Set the full path to your JMeter installation directory.
REM Example: set JMETER_HOME=C:\apps\apache-jmeter-5.6.3
set JMETER_HOME=D:\Tools\apache-jmeter-5.6.3

REM Set the name of your JMeter test plan file (.jmx).
REM This file should be in the same directory as this batch script.
set JMX_FILE=TestPlan.jmx

REM Set the name of the main folder where all test results will be stored.
set MAIN_RESULT_FOLDER=JMeterResults

REM Set the number of threads during the test.
set JTHREADS=-Jthreads=32

REM Set the rampup time of threads during the test.
set JRAMPUP=-Jrampup=32

REM Set the duration of the test.
set JDURATION=-Jduration=1832

REM Set the sartup time before the test.
set JSTARTUP=-Jstartup=30

REM --- Step 2: SCRIPT LOGIC (No changes needed below this line) ---

REM Generate a timestamp in YYYY-MM-DD_HHhMMm format for the folder name.
echo Generating timestamp...
for /f "tokens=2 delims==" %%I in ('wmic os get localdatetime /format:list') do set datetime=%%I
set TIMESTAMP=%datetime:~0,4%-%datetime:~4,2%-%datetime:~6,2%_%datetime:~8,2%h%datetime:~10,2%m

REM Define the full path for this specific test run's results and report.
set RUN_RESULT_FOLDER=%MAIN_RESULT_FOLDER%\ResponseTimeTest_%TIMESTAMP%
set JTL_FILE=%RUN_RESULT_FOLDER%\FurnitureStore_RTT_%TIMESTAMP%.jtl
set REPORT_DIR=%RUN_RESULT_FOLDER%\HTMLReport

REM Create the necessary directories.
echo Creating results directory: %RUN_RESULT_FOLDER%
if not exist "%MAIN_RESULT_FOLDER%" mkdir "%MAIN_RESULT_FOLDER%"
mkdir "%RUN_RESULT_FOLDER%"

REM Check if the JMX file exists before running.
if not exist "%JMX_FILE%" (
    echo ERROR: JMeter test plan '%JMX_FILE%' not found!
    goto :end
)

REM Execute the JMeter test command.
echo ============================================================================
echo Starting JMeter Test: %JMX_FILE%
echo Results will be saved in: %RUN_RESULT_FOLDER%
echo ============================================================================

call "%JMETER_HOME%\bin\jmeter.bat" -n -t "%JMX_FILE%" -l "%JTL_FILE%" %JTHREADS% %JRAMPUP% %JDURATION% %JSTARTUP% -e -o "%REPORT_DIR%"

echo ============================================================================
echo Test finished.
echo HTML report is available at: %REPORT_DIR%\index.html
echo ============================================================================

:end
endlocal
pause
