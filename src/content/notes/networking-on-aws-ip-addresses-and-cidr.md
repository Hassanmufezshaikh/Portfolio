---
title: "Networking on AWS: understanding IP addresses and CIDR"
date: 2024-08-19
source: linkedin
sourceUrl: https://www.linkedin.com/feed/update/urn:li:activity:7231306414395170816/
tags: [AWS, Networking, CIDR]
---

In the world of cloud computing, networking forms the backbone of how services communicate and operate efficiently. One crucial aspect of this is understanding how IP addressing and CIDR (Classless Inter-Domain Routing) work, particularly within the AWS environment.

## What is an IPv4 address?

An IPv4 address is a 32-bit number divided into four octets, each ranging from 0 to 255. For instance, an address like `192.168.1.100` is commonly seen in networking. Each octet represents a portion of the network and host, and understanding this structure is key to managing network configurations.

## Classless Inter-Domain Routing (CIDR)

CIDR was introduced to improve IP address allocation efficiency and routing on the internet. It allows for more flexible subnetting compared to the older class-based system. CIDR notation is represented by an IP address followed by a slash and a prefix length (e.g. `192.168.1.0/24`), which indicates how many bits are used for the network address.

## Why CIDR is important

- **Variable-Length Subnet Masking (VLSM):** CIDR allows for the creation of subnets of different sizes, which optimizes address allocation.
- **Supernetting:** it aggregates multiple networks into a single route, reducing the size of routing tables.
- **Route summarization:** it simplifies routing by summarizing multiple routes into a single entry, improving network efficiency.

## Practical example: calculating usable host addresses

What is the maximum number of usable host addresses in the subnet `192.168.1.0/24`, and how many network bits are there?

Given an IP address of `192.168.1.0` and a prefix length of 24:

1. Convert the IP address to binary: `192.168.1.0 = 11000000.10101000.00000001.00000000`
2. Separate the network bits from the host bits based on the prefix length. Network bits: `11000000.10101000.00000001`. Host bits: `00000000`.
3. Determine the number of usable host addresses: `2^8 - 2 = 254`.

**Result:** the subnet `192.168.1.0/24` has a network address of `192.168.1.0` and a broadcast address of `192.168.1.255`. There are 254 usable host addresses in this subnet.

## Benefits of CIDR in AWS networking

- **Improved IP efficiency:** optimizes IP address usage and extends the lifespan of IPv4.
- **Reduced routing table size:** simplifies routing and improves network performance.
- **Scalability:** adapts seamlessly to changes in network topology.

Try it yourself: what is the maximum number of usable host addresses in the subnet `192.168.0.0/16`?
