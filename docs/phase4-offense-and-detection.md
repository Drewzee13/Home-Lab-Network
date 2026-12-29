# Phase 4 (planned): Attacking my own network

**Status:** Not started. This happens after the hardware and validation phases are done.

The idea is to go after my own network like an attacker would, see what the defenses actually catch, and write it up as a pentest report.

## Rules for myself

- **In scope:** the gateway, switches and APs, my own devices, and test machines I set up for this
- **Out of scope:** anyone else's personal devices in the house, and anything outside the house
- **Before I start:** a written scope doc (targets, dates, methods, when to stop), saved in this repo
- **Nothing destructive:** no DoS, and no changes to devices people use without a way to roll back

## Plan

| # | Project | Tools | What I'm trying to show |
|---|---|---|---|
| 1 | Honeypot on the IoT VLAN | UniFi CyberSecure Honeypot | That I'd catch a hacked smart device poking around |
| 2 | IPS trigger test | Harmless test traffic that matches IPS signatures | That IPS really blocks and alerts |
| 3 | Segmentation scan | Kali VM, nmap | That the VLANs are isolated when scanned from inside each one |
| 4 | Vulnerability scan | Nessus Essentials or OpenVAS | Finding old firmware on the TVs, NVR and speakers, fixing it, scanning again |
| 5 | Standalone honeypot | OpenCanary on a Pi or VM | Fake SSH/SMB/HTTP services that alert when touched |
| 6 | SIEM | Wazuh or Graylog fed by UniFi syslog | Logs in one place with dashboards and alert rules |
| 7 | Wireless check | Kali, my own SSIDs only | Checking WPA3/PMF and guest isolation from the outside |
| 8 | Pentest report | | Scope, method, findings by severity, fixes, retest |

## What I'll put in the repo

- The scope doc
- Screenshots of each detection (honeypot alert, IPS block, SIEM dashboard)
- Scan results before and after fixes
- The final report at `docs/pentest-report.md`
