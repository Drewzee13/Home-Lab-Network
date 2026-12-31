# Changelog

## Dec 30 to 31, 2026: Home server
- Wiped a spare PC and installed Proxmox VE. Only the Work network can manage it, with two-factor on both accounts
- Set up Pi-hole with Unbound behind it, sending encrypted lookups to Quad9. Only my PC uses it for now
- Took Work off the gateway's content filter, which was answering my DNS tests itself
- Made an Ubuntu template and built a VM from it for the web apps
- Added Homepage, Uptime Kuma, Komodo and Beszel, with a snapshot after each one
- Gave the dashboard a dark neon blue theme where the colors show status, plus a Cameras tab and live graphs for the server
- Gave Uptime Kuma a matching look with a snowy mountain background
- Tested phone alerts by stopping an app on purpose
- Blocked tagged VLANs on the server's network port
- New project page, updated client list and three new entries in the troubleshooting log

## Dec 30, 2026: Managed PoE switch
- Installed the Flex 2.5G PoE and retired the old unmanaged switch
- Moved the last three cameras to lower NVR ports. Ports 3, 5 and 9 had to be turned on in the NVR first
- Moved the NVR to the Cameras VLAN. All nine cameras came back
- Moved the Sonos to Smart Devices. The app still works from the main Wi-Fi
- Reseated two cables that had dropped to 100 Mbps
- Found the cable for the Lanai TV and it works. The TV still has to be plugged in
- New screenshots and a before and after of the topology map

## Dec 29, 2026: New addresses
- Changed all five networks from 192.168.x to 10.2.x
- Restarted the closet switch and the NVR to get the last devices onto new addresses
- Second U7 Pro came online. Each AP has its own channels, and 5 GHz is 80 MHz wide now
- Put my PC on the Work network to test it

## Dec 28, 2026: The swap
- Plugged the modem into the UniFi gateway and unplugged the old router. No more double NAT
- Adopted the Flex 2.5G and worked out what's on every port
- Moved both wired TVs to Smart Devices, ports set to Edge with tagged VLANs blocked
- Named every client I could identify (Sonos, Hikvision, Samsung, etc.)
- Traced five unlabeled cables. Two are HDMI/USB extenders for the NVR, one is dead, one is an unused jack, one is still a mystery
- Got the U7 Pro online and turned on 6 GHz
- Turned on MFA for both accounts and checked remote access from my phone on cellular
- Tested isolation: Guest and Smart Devices can't reach the home network, casting still works
- Wired speed about 790 down / 40 up, bufferbloat B
- Refreshed the screenshots and added the topology map and firewall policy list
- Still open: second AP won't power from the old switch

## Dec 25, 2026: Initial setup
- Set up the Cloud Gateway Ultra behind the old router
- Made five VLANs: Home, Work, Smart Devices, Cameras, Guest
- Built the firewall zones, including custom Smart and Cameras zones
- Set up the main, Smart Devices and Guest Wi-Fi networks
- Turned on IPS (Notify and Block) and DNS filtering
- Added new-device and threat alerts and set up my own admin account

## Up next
- Server backups to a USB drive, then test a restore
- Move the rest of the house to Pi-hole
- Lab VLAN with Kali and Wazuh
- Label the closet cables
- Plug in the Lanai TV and put its port on Smart Devices
- Rerun the Guest and Smart Devices isolation tests on the new addresses
- Try to reach my PC from a Smart Devices client by IP (should fail)
- Test Smart Queues
- Phase 4: see docs/phase4-offense-and-detection.md
