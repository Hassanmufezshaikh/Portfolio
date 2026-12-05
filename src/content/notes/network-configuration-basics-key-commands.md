---
title: "Network configuration basics: key commands to know"
date: 2024-09-14
source: linkedin
sourceUrl: https://www.linkedin.com/feed/update/urn:li:activity:7240657495331872768/
tags: [Networking, Linux, Cloud]
cover: /images/notes/network-configuration.webp
---

Sharing some essential network commands that I've found useful:

1. `ping google.com`: check if a host (like Google) is reachable and measure response time.
2. `ifconfig eth0`: view IP address and network info for your `eth0` interface.
3. `traceroute google.com`: trace the path packets take to reach Google, showing any network delays.
4. `ip [OPTIONS] OBJECT COMMAND`: manage network devices, IPs, and routing.
5. `dig google.com`: retrieve DNS information for a domain.
6. `route -n`: display your device's IP routing table.

These commands are great for troubleshooting and configuring networks!
