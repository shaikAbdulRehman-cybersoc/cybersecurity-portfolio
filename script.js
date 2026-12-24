/* ==============================
   MOBILE NAVIGATION
============================== */

const menuButton = document.getElementById("menu-btn");

const navigation = document.getElementById("nav-links");

const navLinks = document.querySelectorAll("#nav-links a");


function toggleMenu() {

  const isOpen = navigation.classList.toggle("open");

  menuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuButton.textContent = isOpen ? "✕" : "☰";

}


function closeMenu() {

  navigation.classList.remove("open");

  menuButton.setAttribute("aria-expanded", "false");

  menuButton.textContent = "☰";

}


menuButton.addEventListener("click", toggleMenu);


navLinks.forEach(link => {

  link.addEventListener("click", closeMenu);

});


document.addEventListener("click", event => {

  if (
    !navigation.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {

    closeMenu();

  }

});


document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    navigation.classList.contains("open")
  ) {

    closeMenu();

    menuButton.focus();

  }

});


window.addEventListener("resize", () => {

  if (window.innerWidth > 950) {

    closeMenu();

  }

});


/* ==============================
   ALL 43 LETSDEFEND BADGES
============================== */


/* FEATURED BADGES — 6 */

const featuredBadges = [

  {
    title: "Cyber Incident Handler",
    image: "incident-handler.png",
    description: "Incident investigation and documentation."
  },

  {
    title: "Phishing Analysis",
    image: "phishing.png",
    description: "Suspicious email and phishing investigation."
  },

  {
    title: "Malware Traffic Analysis",
    image: "malware-traffic.png",
    description: "Network traffic investigation using Wireshark."
  },

  {
    title: "Log Analysis with Sysmon",
    image: "log-analysis-sysmon.png",
    description: "Windows endpoint and security event analysis."
  },

  {
    title: "Splunk Engineer",
    image: "splunk.eng.png",
    description: "Splunk and SIEM training."
  },

  {
    title: "How to Investigate a SIEM Alert?",
    image: "alerts.investigation.png",
    description: "Security alert investigation and validation."
  }

];


/* SOC & SIEM — 12 */

const socBadges = [

  {
    title: "First Blood",
    image: "first-blood.png",
    description: "First simulated SOC alert investigation."
  },

  {
    title: "Incident Handler",
    image: "incident-handler2.png",
    description: "Practical security incident handling."
  },

  {
    title: "Incident Handler - 2",
    image: "handler.png",
    description: "Additional incident handling practice."
  },

  {
    title: "Hunter",
    image: "hunter.png",
    description: "Security alert investigation practice."
  },

  {
    title: "SIEM 101",
    image: "siem101.png",
    description: "SIEM and security monitoring fundamentals."
  },

  {
    title: "SIEM Alert Generation",
    image: "siem.alert.png",
    description: "Understanding SIEM alerts and detection logic."
  },

  {
    title: "SIEM Installation & Configuration",
    image: "siem.config.png",
    description: "SIEM setup and configuration fundamentals."
  },

  {
    title: "Learn Sigma",
    image: "learn.sigma.png",
    description: "Sigma detection rule fundamentals."
  },

  {
    title: "Dynamic Analyst",
    image: "dynamic.Analy.png",
    description: "Practical security analysis training."
  },

  {
    title: "SOC Member",
    image: "soc.member.png",
    description: "Security operations training."
  },

  {
    title: "Detector",
    image: "detector.png",
    description: "Suspicious activity identification."
  },

  {
    title: "Incident Management",
    image: "incident.manage.png",
    description: "Security incident management fundamentals."
  }

];


/* IT SUPPORT & NETWORKING — 10 */

const networkBadges = [

  {
    title: "Windows User",
    image: "Eventlog.win.png",
    description: "Windows user and operating system fundamentals."
  },

  {
    title: "Network Cable",
    image: "networkcable.png",
    description: "Networking and connectivity fundamentals."
  },

  {
    title: "Compromised Network Printer",
    image: "endpoint.png",
    description: "Network device security investigation."
  },

  {
    title: "VoIP",
    image: "Visc.png",
    description: "Voice over IP communication fundamentals."
  },

  {
    title: "IT Security Expert",
    image: "it.expert.png",
    description: "IT security concepts and practical training."
  },

  {
    title: "Lab Builder",
    image: "lab.build.png",
    description: "Practical cybersecurity lab training."
  },

  {
    title: "PowerShell Script",
    image: "power.png",
    description: "Windows PowerShell scripting fundamentals."
  },

  {
    title: "Bash Script",
    image: "script.png",
    description: "Linux shell scripting fundamentals."
  },

  {
    title: "Packet Analyzer",
    image: "packet.analysis.png",
    description: "Network packet inspection and analysis."
  },

  {
    title: "PCAP Analysis",
    image: "pcap-analysis.png",
    description: "Packet capture investigation using Wireshark."
  }

];


/* THREAT INTELLIGENCE & FORENSICS — 8 */

const threatBadges = [

  {
    title: "USB Forensics",
    image: "usb.png",
    description: "Removable device forensic investigation."
  },

  {
    title: "NTFS Forensics",
    image: "NTFS.png",
    description: "Windows file system forensic analysis."
  },

  {
    title: "Interlock Ransomware",
    image: "interlock.png",
    description: "Ransomware investigation training."
  },

  {
    title: "Samba Spy",
    image: "SPY.png",
    description: "Malware behavior investigation."
  },

  {
    title: "PowerShell Keylogger",
    image: "powershall.png",
    description: "Suspicious PowerShell activity analysis."
  },

  {
    title: "VirusTotal Analyst",
    image: "virustotal.png",
    description: "File and URL threat intelligence analysis."
  },

  {
    title: "Threat Intelligence Feeds",
    image: "threat-intel-feeds.png",
    description: "Threat intelligence sources and platforms."
  },

  {
    title: "Malware Analyzer",
    image: "MalwareAnalyzer.png",
    description: "Malware investigation fundamentals."
  }

];


/* WEB SECURITY & AUTHENTICATION — 7 */

const webBadges = [

  {
    title: "Web Attack Investigator",
    image: "web-attack.png",
    description: "Web application threat investigation."
  },

  {
    title: "Web Attack Investigated",
    image: "web.attack.png",
    description: "Practical web security alert investigation."
  },

  {
    title: "Brute Force Attacks",
    image: "BFattacks.png",
    description: "Authentication attack identification."
  },

  {
    title: "Brute Force",
    image: "bruteforce.png",
    description: "Suspicious login activity investigation."
  },

  {
    title: "Kernel Exploit",
    image: "exploit.png",
    description: "Kernel exploitation indicator analysis."
  },

  {
    title: "PHP-CGI (CVE-2024-4577)",
    image: "php.png",
    description: "Web vulnerability investigation training."
  },

  {
    title: "JWT Attacks and Detection",
    image: "jwtattack.png",
    description: "Authentication token security and detection."
  }

];


/* ==============================
   GENERATE BADGE CARDS
============================== */

function renderBadges(badges, containerId) {

  const container = document.getElementById(containerId);

  if (!container) return;

  badges.forEach(badge => {

    const card = document.createElement("a");

    card.className = "badge-card";

    card.href = `images/Jobstimulation/${badge.image}`;

    card.target = "_blank";

    card.rel = "noopener noreferrer";


    const image = document.createElement("img");

    image.src = `images/Jobstimulation/${badge.image}`;

    image.alt = badge.title;

    image.loading = "lazy";


    const content = document.createElement("div");


    const title = document.createElement("h3");

    title.textContent = badge.title;


    const description = document.createElement("p");

    description.textContent = badge.description;


    content.appendChild(title);

    content.appendChild(description);


    card.appendChild(image);

    card.appendChild(content);


    container.appendChild(card);

  });

}


/* DISPLAY BADGES */

renderBadges(featuredBadges, "featured-badges");

renderBadges(socBadges, "soc-badges");

renderBadges(networkBadges, "network-badges");

renderBadges(threatBadges, "threat-badges");

renderBadges(webBadges, "web-badges");


/* AUTOMATIC BADGE COUNT */

const totalBadges =

  featuredBadges.length +
  socBadges.length +
  networkBadges.length +
  threatBadges.length +
  webBadges.length;


document.getElementById("badge-count").textContent =
  totalBadges;


/* ==============================
   ACTIVE NAVIGATION
============================== */

const sections = document.querySelectorAll(
  "main section[id], footer[id]"
);


if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        const currentId = entry.target.id;

        navLinks.forEach(link => {

          const isCurrent =
            link.getAttribute("href") === `#${currentId}`;

          link.classList.toggle("active", isCurrent);

          if (isCurrent) {

            link.setAttribute(
              "aria-current",
              "location"
            );

          } else {

            link.removeAttribute("aria-current");

          }

        });

      }

    });

  }, {

    rootMargin: "-15% 0px -65% 0px",

    threshold: 0

  });


  sections.forEach(section => {

    observer.observe(section);

  });

}


/* ==============================
   AUTOMATIC COPYRIGHT YEAR
============================== */

document.getElementById("year").textContent =
  new Date().getFullYear();
