# Troubleshooting Log

| # | Problem | Cause | Fix | Lesson |
|---|---|---|---|---|
| 1 | Gateway said "No Internet" on first boot | Uplink was in a LAN port | Moved it to WAN | Check the cable first |
| 2 | New PoE switch wouldn't turn on | It doesn't come with a power supply and the gateway has no PoE | Ordered the 54V adapter. A 12V one I had won't work | Read the power specs before install day |
| 3 | Camera subnet overlapped the old router's range | Double NAT while building behind the old router | Moved Cameras to VLAN 60 / 192.168.60.0/24 | Know every subnet in the path, even temporary ones |
| 4 | Guest Wi-Fi showed as "Open" | It was in Hotspot (captive portal) mode | Switched to a normal network with a password and client isolation | Check what actually saved |
| 5 | Five unlabeled cables in the closet | Two were HDMI/USB extenders for the NVR, one dead outdoor drop, one unused jack, one unknown | Kept the extenders off the switch, tested the outdoor jack, labeled everything | No link light doesn't mean a dead cable |
| 6 | Most clients disappeared from the console | I unplugged the uplink by accident | Plugged it back in | Label the uplink, move one cable at a time |
| 7 | Second AP won't power on (still open) | Probably not enough PoE from the old switch | Try it on the Flex 2.5G PoE | |
