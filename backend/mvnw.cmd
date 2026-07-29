@REM Maven Wrapper launcher
@echo off
setlocal
set "MVNW_PROJECTBASEDIR=%~dp0"
set "MVNW_DIST=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.10-bin\scjc"
set "MVNW_HOME=%MVNW_DIST%\apache-maven-3.9.10"
if not exist "%MVNW_HOME%\bin\mvn.cmd" (
  if not exist "%MVNW_DIST%" mkdir "%MVNW_DIST%"
  powershell -NoProfile -Command "$ProgressPreference='SilentlyContinue'; Invoke-WebRequest 'https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.10/apache-maven-3.9.10-bin.zip' -OutFile '%MVNW_DIST%\maven.zip'; Expand-Archive -Force '%MVNW_DIST%\maven.zip' '%MVNW_DIST%'"
  if errorlevel 1 exit /b 1
)
call "%MVNW_HOME%\bin\mvn.cmd" %*
