# Home Server

One spare PC running Proxmox VE. Built December 30 and 31, 2026.

```
mainserver (Proxmox VE)
  ├─ pihole      Debian container    Pi-hole, then Unbound, then Quad9 over TLS
  └─ services    Ubuntu VM, Docker   Homepage, Uptime Kuma, Komodo, Beszel
```

| App | What it does | Opens from |
|---|---|---|
| Proxmox | Runs the container and the VM | Work |
| Pi-hole | Blocks ads and trackers by name | Home and Work |
| Homepage | Dashboard that links to everything | Home and Work |
| Uptime Kuma | Checks 11 things every minute and alerts my phone | Home and Work |
| Komodo | Starts, stops and updates the Docker apps | Work |
| Beszel | CPU, memory, disk and temperature history | Work |

Guest can't reach any of it, and nothing is open to the internet.

## Choices I made

- Pi-hole has its own container, so restarting the apps doesn't take DNS down with them.
- Glances feeds the graphs on the dashboard. It runs without admin rights, and the Proxmox firewall only lets the dashboard machine read it.
- Homepage has no access to Docker. The page has no login, and Docker access is as good as root.
- Beszel's helpers call out to it, so Proxmox and Pi-hole didn't need new open ports.
- Docker's published ports skip the normal host firewall. The admin pages are limited with rules in the `DOCKER-USER` chain.
- Automatic app updates are off. I'd rather update while I'm awake.
- Snapshot after each app. They're on the same drive, so they aren't backups.

## Not done yet

- Nightly backups, an off-site copy and a tested restore
- An outside check for when the whole server is down
- Pi-hole for the rest of the house. Only my PC uses it today
- The lab VLAN, Kali and Wazuh
