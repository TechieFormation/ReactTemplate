import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'turnkey-installation',
    title: 'Turnkey CCTV Installation & Certified Structured Cabling',
    badge: 'Core Service',
    shortDesc: 'End-to-end physical camera deployment, shielded Cat6/Fiber optic laying, neat conduit piping, and secure rack mounting.',
    fullDesc: 'Our certified installation teams handle every detail of physical installation. From mounting cameras at optimum angles to laying plenum-rated fire-resistant Cat6 and single-mode fiber optic cabling, we guarantee neat aesthetics, zero cable droop, and strict electrical surge compliance.',
    deliverables: [
      'Comprehensive on-site physical camera mounting & waterproof junction boxes',
      'Shielded Cat6 / Outdoor Armored Fiber Optic cable pulling & termination',
      'Heavy-duty PVC / Galvanized GI conduit piping with aesthetic routing',
      'Central server rack patch panel dressing, cable tagging, and Fluke certification',
      'NVR configuration, camera IP addressing, subnet isolation, and secure login setup'
    ],
    specsIncluded: [
      'Pure Copper 23AWG Cat6 Cables',
      'Surge Protector Units (SPD)',
      'Weatherproof IP66 Metal Junction Boxes',
      'Proper Grounding & Earthing Verification'
    ],
    suitableFor: 'Warehouses, corporate offices, residential towers, educational institutions, manufacturing factories.',
    iconName: 'Wrench'
  },
  {
    id: 'site-survey-audit',
    title: 'Comprehensive Security Audit & 3D Blind-Spot Site Survey',
    badge: 'Complimentary with Project',
    shortDesc: 'Precision lens selection, focal length calculations, lighting evaluation, and zero-blind-spot coverage mapping before procurement.',
    fullDesc: 'Never guess camera placements. Our senior security engineers visit your premises with laser measurement tools and optical lux meters to calculate the exact Field-of-View (FOV), DORI (Detect, Observe, Recognize, Identify) distances, and lighting variations.',
    deliverables: [
      'CAD / Architectural floor plan mapping with precise camera FOV cones',
      'DORI (Detection, Observation, Recognition, Identification) distance mapping',
      'Ambient lighting lux level audit (determining Starlight vs IR requirements)',
      'Network bandwidth and storage capacity retention calculation (15 to 90 days)',
      'Detailed Bill of Materials (BOM) with transparent line-item pricing'
    ],
    specsIncluded: [
      'Digital Blueprint Overlay',
      'Bandwidth & Bitrate Calculator Report',
      'Storage Sizing Matrix',
      'Power Budget (PoE Switch wattage calculations)'
    ],
    suitableFor: 'New construction sites, expanding facilities, enterprise compliance reviews, high-security facilities.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'ai-video-analytics',
    title: 'AI Smart Video Analytics & Perimeter Intrusion Integration',
    badge: 'Advanced Intelligence',
    shortDesc: 'Automate surveillance with AI license plate recognition (ANPR), facial recognition, perimeter tripwires, and crowd heatmapping.',
    fullDesc: 'Transform passive recording into an active security perimeter. Hi Vision AI algorithms eliminate 99% of false alarms caused by rain, spiders, and tree branches by classifying targets into humans and vehicles in real time.',
    deliverables: [
      'Virtual tripwire line-crossing and intrusion detection perimeter configuration',
      'Automated barrier gate integration with ANPR license plate whitelist/blacklist',
      'Facial recognition entry logging and VIP/Blacklisted visitor alerts',
      'Loitering alerts, abandoned object detection, and vehicle wrong-way alarms',
      'Real-time push notifications and audio siren strobe light active deterrence'
    ],
    specsIncluded: [
      'Deep Learning Inference Edge Cameras',
      'Alarm In/Out Dry Contact Relay Interfacing',
      'CMS / VMS Notification Gateway',
      'Automated Daily Security Incident Summaries'
    ],
    suitableFor: 'Gated communities, logistics hubs, retail malls, perimeter fences, corporate entrances.',
    iconName: 'Cpu'
  },
  {
    id: 'remote-monitoring-cloud',
    title: 'Encrypted Multi-Platform Remote Monitoring & Mobile Access',
    badge: 'Zero Subscription Cloud',
    shortDesc: 'Watch live crystal-clear 4K streams and playback recordings from iOS, Android, macOS, and Windows with military-grade TLS 1.3 encryption.',
    fullDesc: 'Access your security cameras anywhere in the world without complicated router port-forwarding or vulnerable static IP exposures. Hi Vision P2P Cloud provides ultra-low latency streaming with end-to-end AES-256 encryption.',
    deliverables: [
      'Hi Vision Mobile App setup for iOS (iPhone/iPad) and Android smartphones',
      'Hi Vision Guard Desktop CMS software for multi-monitor command center rooms',
      'Multi-tier role management (Admin, Security Guard, Manager permissions)',
      'Instant mobile push alerts with video snapshot snapshots upon trigger',
      'Smart playback search by date, time, camera, and AI target filter'
    ],
    specsIncluded: [
      'P2P Cloud Relay without open inbound ports',
      'TLS 1.3 & AES-256 Data Encryption',
      'Sub-stream bandwidth optimization for 4G/5G phones',
      'Dual-factor authentication (2FA) account security'
    ],
    suitableFor: 'Business owners on the move, branch managers, residential homeowners, security operations teams.',
    iconName: 'Smartphone'
  },
  {
    id: 'enterprise-vms-nvr',
    title: 'Enterprise NVR Storage, RAID Arrays & Failover Setup',
    badge: 'Mission Critical',
    shortDesc: 'High-availability video recording architecture with RAID 5/6 hardware protection, hot-spare failover, and off-site backup.',
    fullDesc: 'Ensure no second of footage is ever lost. We architect centralized NVR and SAN storage arrays with enterprise surveillance-grade hard drives (Seagate SkyHawk AI / WD Purple Pro), redundant power supplies, and hot-swap disk bays.',
    deliverables: [
      'Hardware RAID 1/5/6/10 initialization for automated data recovery upon drive failure',
      'N+1 hot-spare NVR server redundancy for zero recording downtime',
      'Storage archiving policies (H.265+ smart stream optimization)',
      'Automated off-site scheduled backup to secondary NAS or cloud storage',
      'UPS battery backup integration with automated graceful shutdown protocols'
    ],
    specsIncluded: [
      '24/7 1,000,000 hrs MTBF Surveillance HDDs',
      'Dual Gigabit NIC Teaming / Redundancy',
      'eSATA / SAS Expansion Array Support',
      'SNMP Network Health Monitoring'
    ],
    suitableFor: 'Banks, government buildings, pharmaceutical storage, large factories, 64+ camera deployments.',
    iconName: 'HardDrive'
  },
  {
    id: 'amc-maintenance',
    title: 'Annual Maintenance Contracts (AMC) & 24/7 SLA Support',
    badge: 'Long-term Peace of Mind',
    shortDesc: 'Preventive monthly camera cleaning, focus recalibration, firmware security patching, and emergency 4-hour on-site replacement.',
    fullDesc: 'A CCTV camera is only useful when it works when you need it. Our Hi Vision AMC program provides scheduled physical lens polishing, water-seal gasket inspections, HDD health checks, and priority on-site technician dispatch.',
    deliverables: [
      'Quarterly physical cleaning of camera lenses, dome bubbles, and IR shields',
      'Focus & zoom realignment, field-of-view recalibration, and angle adjustments',
      'S.M.A.R.T. hard disk diagnostic scans to prevent recording failures before they happen',
      'Security firmware updates against emerging zero-day network vulnerabilities',
      'Guaranteed 4-hour critical on-site technician response time SLA'
    ],
    specsIncluded: [
      'Free Standby Camera Replacements during repairs',
      'Dedicated Helpdesk Direct Hotline',
      'Quarterly Written System Health Audit Reports',
      'Discounted Hardware Upgrades'
    ],
    suitableFor: 'All active CCTV installations, gated residential complexes, retail chains, enterprise facilities.',
    iconName: 'Clock'
  }
];
