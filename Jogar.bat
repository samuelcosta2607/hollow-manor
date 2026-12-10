@echo off
rem Hollow Manor - duplo clique para jogar no Windows 10/11.
rem Usa Python se estiver instalado; senao usa o PowerShell (ja vem no Windows).
title Hollow Manor
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
  py -3 jogar.py
  if not errorlevel 1 goto fim
)

python -c "import sys; sys.exit(0 if sys.version_info >= (3,8) else 1)" >nul 2>nul
if %errorlevel%==0 (
  python jogar.py
  goto fim
)

echo Python nao encontrado - usando o servidor do PowerShell.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0servidor.ps1"

:fim
