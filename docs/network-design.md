# Network Design

## Topology

```
Internet
  └─ Cable modem (ISP)
       └─ UniFi Cloud Gateway Ultra   router · firewall · IPS · DNS filter · controller
            ├─ Port 2  Office Mac mini       Home
            ├─ Port 3  Home server           Home, tagged blocked (see home-server.md)
            └─ (wall run) Flex 2.5G, managed, closet
                 ├─ Port 1  Living Room TV        Smart Devices, Edge, tagged blocked
                 ├─ Port 2  Craft Room TV         Smart Devices, Edge, tagged blocked
                 ├─ Port 3  Flex 2.5G PoE, managed (its port 9)
                 │            ├─ Port 1  Hikvision NVR     Cameras, Edge, tagged blocked (powers 9 cameras)
                 │            ├─ Port 2  U7 Pro, hall      all VLANs
                 │            ├─ Port 3  U7 Pro, closet    all VLANs
                 │            ├─ Port 4  Sonos main amp    Smart Devices, tagged blocked
                 │            └─ Lanai TV cable, tested, TV not connected yet
                 ├─ Port 5  Uplink to gateway     all VLANs
                 └─ Port 9  Desktop PC (2.5G)     Work, Edge, tagged blocked
```

Two TVs get the NVR's video over HDMI/USB extender cables. Those aren't network cables, so they stay off the switch. The other five Sonos players connect wirelessly through the main amp.

## VLANs

| Network | VLAN | Subnet | Zone | Purpose |
|---|---|---|---|---|
| Home | 1 | 10.2.10.0/24 | Internal | Phones, laptops, personal PCs |
| Work | 20 | 10.2.20.0/24 | Internal | Work devices. My PC is on it for now while I test |
| Smart Devices | 30 | 10.2.30.0/24 | Smart (custom) | TVs, thermostats, doorbell, printer, Sonos speakers |
| Guest | 40 | 10.2.40.0/24 | Hotspot | Visitors: internet only |
| Cameras | 60 | 10.2.60.0/24 | Cameras (custom) | NVR, with nine cameras behind it |

Addresses follow `10.<house>.<network>.x`. This house is 2 and the guest house will be 3, so the two can be linked later without overlapping. They were 192.168.x until December 29, 2026.

Cameras moved from .50 to .60 early on because .50 clashed with the old router's range while I was building behind it.

## Firewall (zone matrix, summary)

| From → To | Policy |
|---|---|
| Internal → Smart, Cameras | Allow (custom policies "Family to Smart Devices" and "Family to Cameras") |
| Smart, Cameras → Internal | Return traffic only |
| Smart ↔ Cameras | Block |
| Guest → Internal | Return traffic only |
| Guest → Smart, Cameras | Block |
| All → Internet | Allow |

mDNS proxy is on Auto so phones on Home can still find and cast to the TVs on Smart Devices. The Sonos app works across it too.

## Wi-Fi

| SSID | VLAN | Bands | Security | Notes |
|---|---|---|---|---|
| Main | Home (1) | 2.4 / 5 / 6 GHz | WPA2/WPA3, PMF optional | 802.11r, 802.11v, band steering |
| Smart Devices | 30 | 2.4 / 5 GHz | WPA2, PMF off | IoT compatibility |
| Guest | 40 | 2.4 / 5 GHz | WPA2 | Client isolation. WPA2/WPA3 is still to do |

2.4 GHz only uses channels 1, 6 and 11. 5 GHz is on 80 MHz channels and 6 GHz on 160 MHz.

| AP | 2.4 GHz | 5 GHz | 6 GHz |
|---|---|---|---|
| Closet | 6 | 40 | 37 |
| Hall | 11 | 149 | 69 |

## Threat prevention

- IPS: Notify and Block on all five networks, 34 of 35 detection types on
- DNS filtering: "Family Protection" (basic) on Home; Work uses Pi-hole on the server; "Guest & Smart Devices" (basic + ad block + Safe Search) on Guest and Smart Devices
- Alerts: new device joined, threat detected, device offline, PoE and loop issues

## Port policy

| Port type | Mode | Native VLAN | Tagged VLANs |
|---|---|---|---|
| Home server | Default | Home | Block All |
| End device (NVR, TV, PC) | Edge | Device's segment | Block All |
| Sonos | Infrastructure | Smart Devices | Block All |
| Access point | Infrastructure | Home | Allow All |
| Uplink / downstream switch | Infrastructure | Home | Allow All |

Sonos stays out of Edge mode because Edge turns on BPDU Guard, and the speakers send spanning tree messages that could trip it.

## Access and maintenance

- The main household account owns the console. I use my own admin account.
- MFA on both accounts
- Weekly automatic backups and updates
- Rogue DHCP server detection on
