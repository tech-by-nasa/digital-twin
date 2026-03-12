🏢 Skyscraper-Net: The Living Digital Twin
"From the Basement to the Clouds: A Networking Manual for Kids and Experts."

Welcome to the digital nervous system of a 50-story skyscraper. This project visualizes how data climbs floors and jumps through hoops to get you onto the internet.

🛠 The Hardware Map (ELI5 Edition)
Component            Expert Definition                                                   Analogy
Edge Router          The Layer 3 gateway connecting the LAN to the WAN.                  The Big Front Door that lets people leave the building to visit the world.
Firewall             Stateful packet inspection for security policy enforcement.         The Castle Guard who checks everyone's ID card before letting them in.
Core Switch          High-capacity backbone (MDF) for inter-VLAN routing.                The Grand Central Station where all the mail gets sorted to the right floor.
Patch Panel          Passive hardware for cable management and termination.              The Power Strip that keeps all the messy wires neat and tidy.
WAP                  IEEE 802.11 node for wireless client connectivity.                  "An Invisible Bubble that gives your iPad ""magic internet air."

CODE SNIPPET:
graph TD
    ISP((Internet)) --- Router[Edge Router]
    Router --- FW[Firewall]
    FW --- Core[MDF: Core Switch]
    Core --- Fiber1[Floor 1-10: IDF Switch]
    Core --- Fiber2[Floor 11-20: IDF Switch]
    Fiber1 --- WAP[Wireless Access Point]
    Fiber1 --- PC[Office Workstation]
