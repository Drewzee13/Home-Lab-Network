# Home Lab: Segmenting a Real Home Network

**Live site:** https://drewzee13.github.io/Home-Lab-Network/

The house I live in used to run on one consumer router with every device on the same network. I rebuilt it on UniFi and split it into five VLANs so work machines, our personal devices, smart-home gear, cameras and guests are kept apart. A zone-based firewall controls what can reach what. IPS runs on every VLAN with DNS filtering on top, and I tested the isolation from real devices instead of trusting the settings.

On December 30 I added a home server that runs ad blocking, monitoring and a dashboard.

People use this network every day, so I built it alongside the old router first and swapped over once it was ready.

**Status:** Phase 2 is nearly done. The managed PoE switch and second AP are in, the NVR is on its own VLAN, and every network moved to 10.2.x addresses. What's left is labeling the closet, then the rest of the testing. The home server is running, and backups for it are next. Progress is in [CHANGELOG.md](CHANGELOG.md).

![Clients on their VLANs](images/11-networks-in-use.png)

## Quick summary

| | |
|---|---|
| VLANs | Home, Work, Smart Devices, Cameras, Guest |
| Firewall | Zone-based. IoT and cameras can answer trusted devices but can't start connections to them |
| IPS | Notify and Block on every VLAN, 33,706 signatures |
| DNS filtering | Light for Home, stricter (ads and trackers blocked) for guests and IoT. Work uses Pi-hole on my server |
| Server | Proxmox running Pi-hole, a dashboard, uptime checks, container management and system stats |
| Wi-Fi | WPA2/WPA3 with PMF on the main SSID, 6 GHz on, separate IoT and guest SSIDs |
| Switch ports | Single-device ports in Edge mode with tagged VLANs blocked |
| Access | My own admin account, MFA on both accounts, weekly backups |
| Tested | Guest and IoT can't reach the home network. Casting across VLANs still works |

## Phases

| Phase | What | Status |
|---|---|---|
| 1 | VLANs, firewall zones, Wi-Fi, IPS, DNS filtering, alerts | Done |
| 2 | Gateway swap, managed switching, UniFi APs | Nearly done |
| 3 | Isolation tests, MFA, device-to-device block test, Smart Queues | Started |
| 4 | Attacking my own setup: honeypots, nmap scans, vuln scans, a SIEM, pentest report | Planned ([details](docs/phase4-offense-and-detection.md)) |

## Hardware

- UniFi Cloud Gateway Ultra
- UniFi Switch Flex 2.5G (managed)
- UniFi Switch Flex 2.5G PoE (managed, replaced an old unmanaged switch)
- Two UniFi U7 Pro access points
- A spare PC, wiped and turned into the server
- Already in the house: Hikvision NVR with 9 cameras, Sonos, smart TVs, a bunch of IoT stuff

## What's in the repo

| Path | |
|---|---|
| `index.html` | Home page with the project list (GitHub Pages) |
| `home-network.html` | The network, start to finish |
| `home-server.html` | The server: how it's set up, locked down and tested |
| `guest-house.html` | Placeholder for the next build |
| `troubleshooting.html` | What broke and how I fixed it |
| `about.html` | About me, skills and contact |
| `assets/` | Shared styles, script and icon |
| `images/` | Screenshots with names, MACs and public IPs removed |
| `docs/network-design.md` | VLANs, firewall rules, Wi-Fi and port setup |
| `docs/home-server.md` | What runs on the server and who can reach it |
| `docs/troubleshooting.md` | Things that broke and how I fixed them |
| `docs/phase4-offense-and-detection.md` | Plan for the pentest and SIEM phase |
| `CHANGELOG.md` | Dated log |

## Skills

**Networking:** VLANs and subnetting, DHCP, staging behind double NAT and cutting over live, PoE power planning, Wi-Fi band and roaming setup

**Security:** segmentation, stateful firewall rules, IPS, DNS filtering, WPA3/PMF, switch port hardening, testing isolation from the client side

**Servers:** Proxmox VMs and containers, Docker Compose, Ubuntu and Debian, SSH keys, host firewalls, encrypted DNS

**Day-to-day:** making changes on a network people depend on, alerting, separate admin access, backups, labeling cables, writing things down

## Privacy

It's a real house. Some network and device names in the screenshots are changed, and MACs, public IPs and passwords are removed. Private IP ranges are real.
