# Network Design

## Topology

```
Internet
  └─ Cable modem (ISP)
       └─ UniFi Cloud Gateway Ultra   router · firewall · IPS · DNS filter · controller
            └─ (wall run) Flex 2.5G, managed, closet
                 ├─ Port 1  Living Room TV        Smart Devices, Edge, tagged blocked
                 ├─ Port 2  Craft Room TV         Smart Devices, Edge, tagged blocked
                 ├─ Port 3  PoE switch (unmanaged, to be replaced by Flex 2.5G PoE)
                 │            ├─ UniFi U7 Pro access point
                 │            ├─ Hikvision NVR (powers 9 cameras on its own PoE ports)
                 │            └─ Sonos speakers
                 ├─ Port 5  Uplink to gateway     all VLANs
                 └─ Port 9  Desktop PC (2.5G)     Home, Edge, tagged blocked
```

Two TVs get the NVR's video over HDMI/USB extender cables. Those aren't network cables, so they stay off the switch.

## VLANs

| Network | VLAN | Subnet | Zone | Purpose |
|---|---|---|---|---|
| Home | 1 | 192.168.1.0/24 | Internal | Phones, laptops, personal PCs |
| Work | 20 | 192.168.20.0/24 | Internal | One work device, once the new switch is connected (empty for now) |
| Smart Devices | 30 | 192.168.30.0/24 | Smart (custom) | TVs, thermostat, doorbell (Sonos speakers still on Home) |
| Guest | 40 | 192.168.40.0/24 | Hotspot | Visitors: internet only |
| Cameras | 60 | 192.168.60.0/24 | Cameras (custom) | NVR and cameras (still on Home until the managed PoE switch is in) |

Cameras moved from .50 to .60 because .50 clashed with the old router's range while I was building behind it.

## Firewall (zone matrix, summary)

| From → To | Policy |
|---|---|
| Internal → Smart, Cameras | Allow (custom policies "Family to Smart Devices" and "Family to Cameras") |
| Smart, Cameras → Internal | Return traffic only |
| Smart ↔ Cameras | Block |
| Guest → Internal | Return traffic only |
| Guest → Smart, Cameras | Block |
| All → Internet | Allow |

mDNS proxy is on Auto so phones on Home can still find and cast to the TVs on Smart Devices.

## Wi-Fi

| SSID | VLAN | Bands | Security | Notes |
|---|---|---|---|---|
| Main | Home (1) | 2.4 / 5 / 6 GHz | WPA2/WPA3, PMF optional | 802.11r, 802.11v, band steering |
| Smart Devices | 30 | 2.4 / 5 GHz | WPA2, PMF off | IoT compatibility |
| Guest | 40 | 2.4 / 5 GHz | WPA2 | Client isolation. WPA2/WPA3 is still to do |

2.4 GHz only uses channels 1, 6 and 11. 5 GHz is on 40 MHz channels and 6 GHz on 160 MHz.

## Threat prevention

- IPS: Notify and Block on all five networks, 34 of 35 detection types on
- DNS filtering: "Family Protection" (basic) on Home and Work; "Guest & Smart Devices" (basic + ad block + Safe Search) on Guest and Smart Devices
- Alerts: new device joined, threat detected, device offline, PoE and loop issues

## Port policy

| Port type | Mode | Native VLAN | Tagged VLANs |
|---|---|---|---|
| End device (TV, PC) | Edge | Device's segment | Block All |
| Uplink / downstream switch | Infrastructure | Home | Allow All |

## Access and maintenance

- The main household account owns the console. I use my own admin account.
- MFA on both accounts
- Weekly automatic backups and updates
- Rogue DHCP server detection on
