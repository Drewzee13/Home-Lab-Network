# Changelog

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
- Power the Flex 2.5G PoE, get the second AP up, move the NVR to the Cameras VLAN
- Try to reach my PC from a Smart Devices client by IP (should fail)
- Test Smart Queues
- Phase 4: see docs/phase4-offense-and-detection.md
