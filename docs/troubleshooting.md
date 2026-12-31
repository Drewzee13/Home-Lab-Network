# Troubleshooting Log

| # | Problem | Cause | Fix | Lesson |
|---|---|---|---|---|
| 1 | Gateway said "No Internet" on first boot | Uplink was in a LAN port | Moved it to WAN | Check the cable first |
| 2 | New PoE switch wouldn't turn on | It doesn't come with a power supply and the gateway has no PoE | Ordered the 54V adapter. A 12V one I had won't work | Read the power specs before install day |
| 3 | Camera subnet overlapped the old router's range | Double NAT while building behind the old router | Moved Cameras to VLAN 60 / 192.168.60.0/24 | Know every subnet in the path, even temporary ones |
| 4 | Guest Wi-Fi showed as "Open" | It was in Hotspot (captive portal) mode | Switched to a normal network with a password and client isolation | Check what actually saved |
| 5 | Five unlabeled cables in the closet | Two were HDMI/USB extenders for the NVR, one dead outdoor drop, one unused jack, one unknown | Kept the extenders off the switch, tested the outdoor jack, labeled everything | No link light doesn't mean a dead cable |
| 6 | Most clients disappeared from the console | I unplugged the uplink by accident | Plugged it back in | Label the uplink, move one cable at a time |
| 7 | Second AP wouldn't power on | Most likely the old PoE switch, which was also powering three cameras | Moved the cameras to the NVR's PoE ports and it came on. Both APs are on the Flex 2.5G PoE now | Look at what else the switch is powering |
| 8 | Sonos, a Mac mini and the NVR dropped off after the main network's addresses changed | They kept their old addresses because their links never went down | Restarted the closet switch, then the NVR | Plan on restarting stubborn devices when a subnet changes |
| 9 | Three cameras offline after moving their cables | Those PoE ports were turned off in the NVR | Turned them on under Camera Management | Check the port's settings before the cable |
| 10 | New switch's uplink ran at 100 Mbps | Half-seated plug | Reseated it, back to 2.5 GbE | Check link speeds after touching cables |
| 11 | DNS tests failed, and lookups to an address that doesn't exist still got answers | The gateway's content filter was catching plain DNS and answering it | Took Work off the filter and switched the server to encrypted DNS | Test with something that should fail |
| 12 | The server's port carried traffic for every VLAN | The gateway port allowed all tagged VLANs by default | Blocked tagged VLANs on that port | Lock the port when you plug the device in |
| 13 | An app opened even though the VM's firewall didn't allow its port | Docker's own rules get checked first | Added rules in Docker's chain so admin pages only answer Work | Try to get past a firewall rule before calling it done |
