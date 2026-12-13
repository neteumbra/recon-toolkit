/* Recon is the bug — toolkit data + rendering
 * Content curated by @MAXdeg0. Field manual checked 8 Dec 2026.
 */

const PIPELINE = [
  {
    n: '01',
    name: 'Scope',
    desc: "Expand the program's roots into everything they own",
    cmd: "asnmap -org 'Target Inc' -silent | anew ranges.txt"
  },
  {
    n: '02',
    name: 'Subdomains',
    desc: 'Every passive source at once',
    cmd: 'subfinder -d target.com -all -silent | anew subs.txt'
  },
  {
    n: '03',
    name: 'Resolve',
    desc: 'Keep only names that resolve, wildcards filtered',
    cmd: 'puredns resolve subs.txt -r resolvers.txt -w resolved.txt'
  },
  {
    n: '04',
    name: 'Probe',
    desc: 'Live web servers with status, title and tech',
    cmd: 'httpx -l resolved.txt -sc -title -td -o live.txt'
  },
  {
    n: '05',
    name: 'Crawl',
    desc: 'Live crawl plus archived URLs, deduplicated',
    cmd: 'katana -list live.txt -jc -silent | anew urls.txt && gau --subs target.com | anew urls.txt'
  },
  {
    n: '06',
    name: 'Scan',
    desc: 'Templates for the quick wins',
    cmd: 'nuclei -l live.txt -s medium,high,critical -o findings.txt'
  }
];

const CATEGORIES = [
  {
    id: 'scope-assets',
    num: '01',
    name: 'Scope & assets',
    desc: "Who owns what. Map ASNs, IP ranges, certificates and acquisitions before you touch a subdomain.",
    tools: [
      { id: '01', type: 'Web', name: 'bgp.he.net', desc: "Hurricane Electric's BGP toolkit: search an org name, get its ASNs, prefixes and peers.", url: 'https://bgp.he.net' },
      { id: '02', type: 'CLI', name: 'asnmap', desc: 'Maps an organisation, domain or IP to its ASN and CIDR ranges from the command line.', cmd: "asnmap -org 'Target Inc' -silent", github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/asnmap', stars: '1.2k', updated: 'Nov 2026' },
      { id: '03', type: 'CLI', name: 'mapcidr', desc: 'Expands, splits and aggregates CIDR ranges so you can feed them to other tools.', cmd: 'mapcidr -cidr 192.0.2.0/24 -silent', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/mapcidr', stars: '1.2k', updated: 'Dec 2026' },
      { id: '04', type: 'CLI', name: 'Metabigor', desc: "OSINT helper that finds an org's IP ranges and ASN info without an API key.", cmd: "echo 'Target Inc' | metabigor net --org -o ranges.txt", github: 'github · j3ssie', githubUrl: 'https://github.com/j3ssie/metabigor', stars: '1.9k', updated: 'Aug 2026' },
      { id: '05', type: 'CLI', name: 'tlsx', desc: 'Grabs TLS certificates at scale; SAN and CN fields reveal more hostnames and sibling domains.', cmd: 'tlsx -l hosts.txt -san -cn -silent', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/tlsx', stars: '1.2k', updated: 'Dec 2026' },
      { id: '06', type: 'CLI', name: 'cdncheck', desc: "Tells you which IPs sit behind a CDN, cloud or WAF so you don't waste scans on Cloudflare.", cmd: 'cdncheck -i ips.txt', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/cdncheck', stars: '1k', updated: 'Dec 2026' },
      { id: '07', type: 'Dataset', name: 'bounty-targets-data', desc: 'Hourly-updated dump of in-scope assets from public HackerOne, Bugcrowd, Intigriti and YesWeHack programs.', github: 'github · arkadiyt', githubUrl: 'https://github.com/arkadiyt/bounty-targets-data', stars: '4k', updated: 'Dec 2026' }
    ]
  },
  {
    id: 'subdomains',
    num: '02',
    name: 'Subdomains',
    desc: "Passive sources, certificate logs and permutations. Collect every name, sort out what's real later.",
    tools: [
      { id: '08', type: 'CLI', name: 'subfinder', desc: 'Fast passive subdomain enumeration across dozens of sources. The default first step.', cmd: 'subfinder -d target.com -all -silent -o subs.txt', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/subfinder', stars: '14.9k', updated: 'Dec 2026' },
      { id: '09', type: 'CLI', name: 'Amass', desc: "OWASP's in-depth attack-surface mapper: passive sources, DNS, scraping and graph storage.", cmd: 'amass enum -d target.com', github: 'github · owasp-amass', githubUrl: 'https://github.com/owasp-amass/amass', stars: '15.6k', updated: 'Oct 2026' },
      { id: '10', type: 'CLI', name: 'assetfinder', desc: 'Tiny, fast tool by tomnomnom that finds domains and subdomains related to a target.', cmd: 'assetfinder --subs-only target.com', github: 'github · tomnomnom', githubUrl: 'https://github.com/tomnomnom/assetfinder', stars: '3.7k', updated: 'Apr 2020' },
      { id: '11', type: 'CLI', name: 'Findomain', desc: 'Rust subdomain finder that pulls from certificate logs and APIs, with built-in resolving.', cmd: 'findomain -t target.com -u subs.txt', github: 'github · Findomain', githubUrl: 'https://github.com/Findomain/Findomain', stars: '3.9k', updated: 'Nov 2026' },
      { id: '12', type: 'Dataset', name: 'Chaos', desc: "ProjectDiscovery's public dataset of subdomains for bug bounty programs, plus a CLI client.", cmd: 'chaos -d target.com -silent', url: 'https://chaos.projectdiscovery.io', urlLabel: 'chaos.projectdiscovery.io' },
      { id: '13', type: 'Web', name: 'crt.sh', desc: 'Certificate Transparency search. Every cert ever issued for the domain, with its names.', cmd: "curl -s 'https://crt.sh/?q=%25.target.com&output=json' | jq -r '.[].name_value' | sort -u", url: 'https://crt.sh', urlLabel: 'crt.sh' },
      { id: '14', type: 'CLI', name: 'github-subdomains', desc: 'Finds subdomains of a target mentioned in public GitHub code.', cmd: 'github-subdomains -d target.com -t $GITHUB_TOKEN', github: 'github · gwen001', githubUrl: 'https://github.com/gwen001/github-subdomains', stars: '877', updated: 'Mar 2023' },
      { id: '15', type: 'CLI', name: 'alterx', desc: 'Generates smart subdomain permutations (dev-api, api-staging...) from names you already found.', cmd: 'cat subs.txt | alterx | dnsx -silent', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/alterx', stars: '1k', updated: 'Dec 2026' }
    ]
  },
  {
    id: 'dns-resolve-brute',
    num: '03',
    name: 'DNS resolve & brute',
    desc: "Turn a pile of names into ones that actually resolve, and brute-force the ones nobody published.",
    tools: [
      { id: '16', type: 'CLI', name: 'puredns', desc: 'Accurate mass resolver and bruteforcer built on massdns that filters wildcards and poisoned answers.', cmd: 'puredns resolve subs.txt -r resolvers.txt -w resolved.txt', github: 'github · d3mondev', githubUrl: 'https://github.com/d3mondev/puredns', stars: '2.3k', updated: 'Feb 2026' },
      { id: '17', type: 'CLI', name: 'dnsx', desc: 'Multi-purpose DNS toolkit: resolve, pull records, check wildcards, brute-force.', cmd: 'dnsx -l subs.txt -a -resp -silent', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/dnsx', stars: '2.9k', updated: 'Dec 2026' },
      { id: '18', type: 'CLI', name: 'shuffledns', desc: 'massdns wrapper for active bruteforce and resolving, with wildcard handling.', cmd: 'shuffledns -d target.com -w words.txt -r resolvers.txt -mode bruteforce', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/shuffledns', stars: '1.7k', updated: 'Nov 2026' },
      { id: '19', type: 'CLI', name: 'massdns', desc: 'High-performance stub resolver. The engine under puredns and shuffledns.', cmd: 'massdns -r resolvers.txt -t A -o S -w out.txt subs.txt', github: 'github · blechschmidt', githubUrl: 'https://github.com/blechschmidt/massdns', stars: '3.7k', updated: 'Sep 2026' },
      { id: '20', type: 'Dataset', name: 'trickest/resolvers', desc: 'Regularly refreshed list of public DNS resolvers that actually work, ready for massdns.', cmd: 'wget https://raw.githubusercontent.com/trickest/resolvers/main/resolvers.txt', github: 'github · trickest', githubUrl: 'https://github.com/trickest/resolvers', stars: '1.1k', updated: 'Oct 2026' },
      { id: '21', type: 'CLI', name: 'dnsvalidator', desc: 'Builds your own list of trustworthy resolvers by checking them against known answers.', cmd: 'dnsvalidator -tL https://public-dns.info/nameservers.txt -threads 100 -o resolvers.txt', github: 'github · vortexau', githubUrl: 'https://github.com/vortexau/dnsvalidator', stars: '755', updated: 'Sep 2026' }
    ]
  },
  {
    id: 'http-probing',
    num: '04',
    name: 'HTTP probing',
    desc: "Which hosts answer, what they run, what they look like. Screenshots beat reading 4,000 status codes.",
    tools: [
      { id: '22', type: 'CLI', name: 'httpx', desc: 'Probes hosts for live web servers and returns status, title, tech stack and more in one pass.', cmd: 'httpx -l resolved.txt -sc -title -td -o live.txt', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/httpx', stars: '10.7k', updated: 'Dec 2026' },
      { id: '23', type: 'CLI', name: 'gowitness', desc: 'Screenshots every live site with headless Chrome and gives you a browsable report.', cmd: 'gowitness scan file -f live.txt', github: 'github · sensepost', githubUrl: 'https://github.com/sensepost/gowitness', stars: '4.6k', updated: 'Oct 2026' },
      { id: '24', type: 'CLI', name: 'EyeWitness', desc: 'Screenshots websites, grabs headers and flags default credentials where it recognises the app.', cmd: './EyeWitness.py -f live.txt --web', github: 'github · RedSiege', githubUrl: 'https://github.com/RedSiege/EyeWitness', stars: '5.9k', updated: 'Dec 2026' },
      { id: '25', type: 'CLI', name: 'wafw00f', desc: 'Fingerprints the web application firewall in front of a site.', cmd: 'wafw00f https://target.com', github: 'github · EnableSecurity', githubUrl: 'https://github.com/EnableSecurity/wafw00f', stars: '6.6k', updated: 'Dec 2026' }
    ]
  },
  {
    id: 'port-scanning',
    num: '05',
    name: 'Port scanning',
    desc: 'The web app on 443 is the front door. Admin panels live on the other ports.',
    tools: [
      { id: '26', type: 'CLI', name: 'naabu', desc: 'Fast SYN/CONNECT port scanner that pipes cleanly into httpx and nuclei.', cmd: 'naabu -list hosts.txt -top-ports 1000 -silent', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/naabu', stars: '6.4k', updated: 'Dec 2026' },
      { id: '27', type: 'CLI', name: 'Nmap', desc: 'The reference port scanner: service detection, versions and NSE scripts.', cmd: 'nmap -sV -sC -p- -T4 target.com', url: 'https://nmap.org', urlLabel: 'nmap.org' },
      { id: '28', type: 'CLI', name: 'masscan', desc: 'Asynchronous scanner built for huge IP ranges. Use a sane --rate on bounty targets.', cmd: 'masscan -p1-65535 192.0.2.0/24 --rate 1000', github: 'github · robertdavidgraham', githubUrl: 'https://github.com/robertdavidgraham/masscan', stars: '26.2k', updated: 'Oct 2026' },
      { id: '29', type: 'CLI', name: 'RustScan', desc: 'Finds open ports fast, then hands them to Nmap for the detailed scan.', cmd: 'rustscan -a target.com -- -sV', github: 'github · RustScan', githubUrl: 'https://github.com/bee-san/RustScan', stars: '20.9k', updated: 'Dec 2026' },
      { id: '30', type: 'CLI', name: 'smap', desc: "Nmap-style output from Shodan's free InternetDB, with zero packets sent to the target.", cmd: 'smap -iL hosts.txt', github: 'github · s0md3v', githubUrl: 'https://github.com/s0md3v/Smap', stars: '3.3k', updated: 'Aug 2026' }
    ]
  },
  {
    id: 'crawling-urls',
    num: '06',
    name: 'Crawling & URLs',
    desc: 'Live crawling plus archived URLs. Old endpoints that still respond are where bugs hide.',
    tools: [
      { id: '31', type: 'CLI', name: 'katana', desc: 'Next-gen crawler with headless mode and JavaScript endpoint parsing.', cmd: 'katana -list live.txt -d 3 -jc -silent -o crawl.txt', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/katana', stars: '18k', updated: 'Dec 2026' },
      { id: '32', type: 'CLI', name: 'gau', desc: 'getallurls: known URLs from the Wayback Machine, Common Crawl, OTX and URLScan.', cmd: 'gau --subs target.com > urls.txt', github: 'github · lc', githubUrl: 'https://github.com/lc/gau', stars: '5.2k', updated: 'Oct 2026' },
      { id: '33', type: 'CLI', name: 'waybackurls', desc: 'Pulls every URL the Wayback Machine has for a domain.', cmd: 'echo target.com | waybackurls', github: 'github · tomnomnom', githubUrl: 'https://github.com/tomnomnom/waybackurls', stars: '4.6k', updated: 'Apr 2022' },
      { id: '34', type: 'CLI', name: 'waymore', desc: 'Goes further than waybackurls: more sources, and it can download archived responses too.', cmd: 'waymore -i target.com -mode U', github: 'github · xnl-h4ck3r', githubUrl: 'https://github.com/xnl-h4ck3r/waymore', stars: '2.8k', updated: 'Jun 2026' },
      { id: '35', type: 'CLI', name: 'hakrawler', desc: 'Simple, fast crawler for URLs and JavaScript file locations.', cmd: 'echo https://target.com | hakrawler -subs', github: 'github · hakluke', githubUrl: 'https://github.com/hakluke/hakrawler', stars: '5.2k', updated: 'Aug 2026' },
      { id: '36', type: 'CLI', name: 'GoSpider', desc: 'Fast web spider that also parses sitemap, robots.txt and JS files.', cmd: 'gospider -s https://target.com -d 2 -c 10', github: 'github · jaeles-project', githubUrl: 'https://github.com/jaeles-project/gospider', stars: '3k', updated: 'Mar 2024' },
      { id: '37', type: 'CLI', name: 'urlfinder', desc: 'Passive URL collection from many sources, by ProjectDiscovery.', cmd: 'urlfinder -d target.com', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/urlfinder', stars: '928', updated: 'Dec 2026' },
      { id: '38', type: 'CLI', name: 'uro', desc: 'Declutters URL lists: drops duplicates, near-duplicates and boring static files.', cmd: 'cat urls.txt | uro > clean.txt', github: 'github · s0md3v', githubUrl: 'https://github.com/s0md3v/uro', stars: '1.6k', updated: 'Feb 2025' },
      { id: '39', type: 'CLI', name: 'unfurl', desc: 'Pulls parts out of URLs: domains, paths, parameter keys and values.', cmd: 'cat urls.txt | unfurl --unique keys', github: 'github · tomnomnom', githubUrl: 'https://github.com/tomnomnom/unfurl', stars: '1.3k', updated: 'Jul 2022' },
      { id: '40', type: 'CLI', name: 'gf', desc: 'grep wrapper with saved patterns to pull likely XSS, SSRF or redirect params from URL lists.', cmd: 'cat urls.txt | gf redirect', github: 'github · tomnomnom', githubUrl: 'https://github.com/tomnomnom/gf', stars: '2.1k', updated: 'Jun 2020' }
    ]
  },
  {
    id: 'js-secrets',
    num: '07',
    name: 'JS & secrets',
    desc: 'JavaScript leaks routes, keys and internal hosts. Read it with tools, not by hand.',
    tools: [
      { id: '41', type: 'CLI', name: 'LinkFinder', desc: 'Finds endpoints and their parameters inside JavaScript files.', cmd: 'python3 linkfinder.py -i https://target.com/app.js -o cli', github: 'github · GerbenJavado', githubUrl: 'https://github.com/GerbenJavado/LinkFinder', stars: '4.5k', updated: 'Apr 2024' },
      { id: '42', type: 'CLI', name: 'SecretFinder', desc: 'LinkFinder-based script that hunts API keys, tokens and other secrets in JS.', cmd: 'python3 SecretFinder.py -i https://target.com/app.js -o cli', github: 'github · m4ll0k', githubUrl: 'https://github.com/m4ll0k/SecretFinder', stars: '2.6k', updated: 'May 2024' },
      { id: '43', type: 'CLI', name: 'jsluice', desc: "Bishop Fox's parser that extracts URLs, paths and secrets from JavaScript properly, via its syntax tree.", cmd: 'jsluice urls app.js', github: 'github · BishopFox', githubUrl: 'https://github.com/BishopFox/jsluice', stars: '2k', updated: 'Jan 2024' },
      { id: '44', type: 'CLI', name: 'xnLinkFinder', desc: 'Finds links and parameters in JS, HTML and Burp exports, and builds a target-specific wordlist.', cmd: 'xnLinkFinder -i https://target.com -sf target.com -o links.txt', github: 'github · xnl-h4ck3r', githubUrl: 'https://github.com/xnl-h4ck3r/xnLinkFinder', stars: '1.6k', updated: 'Mar 2026' },
      { id: '45', type: 'CLI', name: 'subjs', desc: 'Fetches JavaScript file URLs from a list of live hosts.', cmd: 'cat live.txt | subjs', github: 'github · lc', githubUrl: 'https://github.com/lc/subjs', stars: '873', updated: 'Jul 2025' },
      { id: '46', type: 'CLI', name: 'sourcemapper', desc: 'Rebuilds original source code from exposed JavaScript source maps.', cmd: 'sourcemapper -url https://target.com/main.js.map -output ./src', github: 'github · denandz', githubUrl: 'https://github.com/denandz/sourcemapper', stars: '1.5k', updated: 'Jul 2026' }
    ]
  },
  {
    id: 'parameters',
    num: '08',
    name: 'Parameters',
    desc: 'Hidden parameters are attack surface nobody documented. Find them before you fuzz them.',
    tools: [
      { id: '47', type: 'CLI', name: 'Arjun', desc: 'Discovers hidden HTTP parameters by testing large name lists in few requests.', cmd: 'arjun -u https://target.com/endpoint', github: 'github · s0md3v', githubUrl: 'https://github.com/s0md3v/Arjun', stars: '6.5k', updated: 'Feb 2025' },
      { id: '48', type: 'CLI', name: 'ParamSpider', desc: 'Mines archived URLs for a domain and outputs the ones that take parameters.', cmd: 'paramspider -d target.com', github: 'github · devanshbatham', githubUrl: 'https://github.com/devanshbatham/ParamSpider', stars: '3.2k', updated: 'Mar 2026' },
      { id: '49', type: 'CLI', name: 'x8', desc: 'Rust hidden-parameter discovery tool, fast and accurate on tricky responses.', cmd: "x8 -u 'https://target.com/' -w params.txt", github: 'github · Sh1Yo', githubUrl: 'https://github.com/Sh1Yo/x8', stars: '2.1k', updated: 'Sep 2024' },
      { id: '50', type: 'Burp ext', name: 'Param Miner', desc: "PortSwigger's Burp extension that guesses unlinked parameters and headers; great for cache poisoning.", github: 'github · PortSwigger', githubUrl: 'https://github.com/PortSwigger/param-miner', stars: '1.5k', updated: 'Aug 2026' }
    ]
  },
  {
    id: 'content-fuzzing',
    num: '09',
    name: 'Content & fuzzing',
    desc: 'Directories, files, API routes. Fast fuzzers plus good wordlists.',
    tools: [
      { id: '51', type: 'CLI', name: 'ffuf', desc: 'Fast web fuzzer for directories, vhosts, parameters, anything you can mark with FUZZ.', cmd: 'ffuf -u https://target.com/FUZZ -w words.txt -ac -mc all -fc 404', github: 'github · ffuf', githubUrl: 'https://github.com/ffuf/ffuf', stars: '17.2k', updated: 'Sep 2026' },
      { id: '52', type: 'CLI', name: 'feroxbuster', desc: 'Rust content discovery that recurses into found directories automatically.', cmd: 'feroxbuster -u https://target.com -w words.txt', github: 'github · epi052', githubUrl: 'https://github.com/epi052/feroxbuster', stars: '8.2k', updated: 'Nov 2026' },
      { id: '53', type: 'CLI', name: 'dirsearch', desc: 'Mature path brute-forcer with a good built-in wordlist and extension handling.', cmd: 'dirsearch -u https://target.com -e php,bak,zip', github: 'github · maurosoria', githubUrl: 'https://github.com/maurosoria/dirsearch', stars: '15.2k', updated: 'Dec 2026' },
      { id: '54', type: 'CLI', name: 'gobuster', desc: 'Brute-forces directories, DNS subdomains, vhosts and cloud buckets.', cmd: 'gobuster dir -u https://target.com -w words.txt', github: 'github · OJ', githubUrl: 'https://github.com/OJ/gobuster', stars: '14.4k', updated: 'Jan 2026' },
      { id: '55', type: 'CLI', name: 'Kiterunner', desc: "Assetnote's API route discovery: sends real-world API requests, not just paths.", cmd: 'kr scan https://target.com -w routes-large.kite', github: 'github · assetnote', githubUrl: 'https://github.com/assetnote/kiterunner', stars: '3.3k', updated: 'May 2021' },
      { id: '56', type: 'App', name: 'Burp Suite', desc: 'The intercepting proxy most hunters work in: repeater, intruder and a huge extension store.', url: 'https://portswigger.net/burp', urlLabel: 'portswigger.net' },
      { id: '57', type: 'App', name: 'Caido', desc: 'Lightweight, modern web security proxy written in Rust.', url: 'https://caido.io', urlLabel: 'caido.io' },
      { id: '58', type: 'App', name: 'ZAP', desc: 'Open-source intercepting proxy and active scanner, born as an OWASP flagship project.', github: 'github · zaproxy', githubUrl: 'https://github.com/zaproxy/zaproxy', stars: '16.4k', updated: 'Dec 2026' }
    ]
  },
  {
    id: 'vuln-scanning',
    num: '10',
    name: 'Vuln scanning',
    desc: 'Templates and focused scanners for the quick wins: takeovers, misconfigs, XSS, CORS, SQLi.',
    tools: [
      { id: '59', type: 'CLI', name: 'nuclei', desc: 'Template-based scanner. Thousands of community checks for CVEs, misconfigs and exposures.', cmd: 'nuclei -l live.txt -s medium,high,critical', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/nuclei', stars: '33.6k', updated: 'Dec 2026' },
      { id: '60', type: 'Dataset', name: 'nuclei-templates', desc: 'The community template library nuclei runs. Read them to learn what to look for.', cmd: 'nuclei -update-templates', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/nuclei-templates', stars: '13.5k', updated: 'Dec 2026' },
      { id: '61', type: 'CLI', name: 'Dalfox', desc: 'Parameter analysis and XSS scanner with DOM checks and blind XSS support.', cmd: 'dalfox file urls.txt', github: 'github · hahwul', githubUrl: 'https://github.com/hahwul/dalfox', stars: '5.4k', updated: 'Dec 2026' },
      { id: '62', type: 'CLI', name: 'sqlmap', desc: 'Automatic SQL injection detection and exploitation. Mind the program rules.', cmd: "sqlmap -u 'https://target.com/item?id=1' --batch", github: 'github · sqlmapproject', githubUrl: 'https://github.com/sqlmapproject/sqlmap', stars: '39.2k', updated: 'Dec 2026' },
      { id: '63', type: 'CLI', name: 'subzy', desc: 'Checks a subdomain list for takeover fingerprints.', cmd: 'subzy run --targets subs.txt', github: 'github · PentestPad', githubUrl: 'https://github.com/PentestPad/subzy', stars: '1.6k', updated: 'Sep 2024' },
      { id: '64', type: 'Dataset', name: 'can-i-take-over-xyz', desc: 'The reference list of which services are vulnerable to subdomain takeover, and how.', github: 'github · EdOverflow', githubUrl: 'https://github.com/EdOverflow/can-i-take-over-xyz', stars: '5.9k', updated: 'Feb 2025' },
      { id: '65', type: 'CLI', name: 'interactsh', desc: 'Out-of-band interaction server for catching blind SSRF, XXE and RCE callbacks.', cmd: 'interactsh-client', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/interactsh', stars: '4.7k', updated: 'Dec 2026' }
    ]
  },
  {
    id: 'cloud-buckets',
    num: '11',
    name: 'Cloud & buckets',
    desc: 'Storage buckets and cloud assets named after the target, open or misconfigured.',
    tools: [
      { id: '66', type: 'CLI', name: 'cloud_enum', desc: 'Enumerates public AWS, Azure and GCP resources built from a keyword.', cmd: 'python3 cloud_enum.py -k target', github: 'github · initstring', githubUrl: 'https://github.com/initstring/cloud_enum', stars: '2.2k', updated: 'Oct 2026' },
      { id: '67', type: 'CLI', name: 'S3Scanner', desc: "Finds open S3-compatible buckets and dumps what's readable.", cmd: 's3scanner -bucket target-assets', github: 'github · sa7mon', githubUrl: 'https://github.com/sa7mon/S3Scanner', stars: '3.2k', updated: 'Jul 2026' },
      { id: '68', type: 'Web', name: 'GrayHatWarfare', desc: 'Searchable index of open cloud buckets and the files inside them.', url: 'https://buckets.grayhatwarfare.com', urlLabel: 'buckets.grayhatwarfare.com' }
    ]
  },
  {
    id: 'github-code-leaks',
    num: '12',
    name: 'GitHub & code leaks',
    desc: 'Employees push keys and internal hostnames to public repos. Search them, then verify what you find.',
    tools: [
      { id: '69', type: 'CLI', name: 'TruffleHog', desc: 'Finds, classifies and verifies leaked credentials in git, GitHub orgs, S3 and more.', cmd: 'trufflehog github --org=target --only-verified', github: 'github · trufflesecurity', githubUrl: 'https://github.com/trufflesecurity/trufflehog', stars: '29.9k', updated: 'Dec 2026' },
      { id: '70', type: 'CLI', name: 'Gitleaks', desc: 'Fast secret scanner for git repos, directories and stdin.', cmd: 'gitleaks git -v ./repo', github: 'github · gitleaks', githubUrl: 'https://github.com/gitleaks/gitleaks', stars: '31.7k', updated: 'Oct 2026' },
      { id: '71', type: 'Web', name: 'GitHub code search', desc: "Search every public repo. Try the target's domain with words like password, token or internal.", cmd: '"target.com" password', url: 'https://github.com/search?type=code', urlLabel: 'github.com' },
      { id: '72', type: 'CLI', name: 'git-hound', desc: 'Searches GitHub for exposed API keys tied to a domain or pattern.', github: 'github · tillson', githubUrl: 'https://github.com/tillson/git-hound', stars: '1.5k', updated: 'Nov 2025' }
    ]
  },
  {
    id: 'search-engines',
    num: '13',
    name: 'Search engines',
    desc: 'Internet-wide scan data. Find hosts, certs and exposed services without scanning yourself.',
    tools: [
      { id: '73', type: 'Web', name: 'Shodan', desc: 'Search engine for internet-connected devices and services.', cmd: 'ssl.cert.subject.cn:"target.com"', url: 'https://www.shodan.io', urlLabel: 'shodan.io' },
      { id: '74', type: 'Web', name: 'Censys', desc: 'Internet-wide scan data on hosts and certificates.', url: 'https://censys.com', urlLabel: 'censys.com' },
      { id: '75', type: 'Web', name: 'FOFA', desc: 'Cyberspace mapping engine with strong coverage of Asian infrastructure.', url: 'https://en.fofa.info', urlLabel: 'en.fofa.info' },
      { id: '76', type: 'Web', name: 'ZoomEye', desc: 'Cyberspace search engine for hosts, services and web components.', url: 'https://www.zoomeye.ai', urlLabel: 'zoomeye.ai' },
      { id: '77', type: 'Web', name: 'Netlas', desc: 'Searchable scans of hosts, DNS, WHOIS and certificates.', url: 'https://netlas.io', urlLabel: 'netlas.io' },
      { id: '78', type: 'Web', name: 'LeakIX', desc: 'Indexes exposed services and the leaks found on them.', url: 'https://leakix.net', urlLabel: 'leakix.net' },
      { id: '79', type: 'Web', name: 'urlscan.io', desc: 'Scans and archives how websites load: requests, domains, scripts.', url: 'https://urlscan.io', urlLabel: 'urlscan.io' },
      { id: '80', type: 'CLI', name: 'uncover', desc: 'Queries Shodan, Censys, FOFA and more from one CLI with your own keys.', cmd: "uncover -q 'ssl:\"target.com\"' -e shodan,censys", github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/uncover', stars: '3.1k', updated: 'Dec 2026' }
    ]
  },
  {
    id: 'automation',
    num: '14',
    name: 'Automation',
    desc: 'Frameworks that chain the whole workflow, and the glue that keeps it running.',
    tools: [
      { id: '81', type: 'Framework', name: 'reconFTW', desc: 'One script that runs the whole recon chain: subdomains, probing, URLs, JS, vuln checks.', cmd: './reconftw.sh -d target.com -r', github: 'github · six2dez', githubUrl: 'https://github.com/six2dez/reconftw', stars: '8.4k', updated: 'Oct 2026' },
      { id: '82', type: 'Framework', name: 'BBOT', desc: "Black Lantern Security's recursive OSINT and recon engine with presets.", cmd: 'bbot -t target.com -p subdomain-enum', github: 'github · blacklanternsecurity', githubUrl: 'https://github.com/blacklanternsecurity/bbot', stars: '11.5k', updated: 'Nov 2026' },
      { id: '83', type: 'Framework', name: 'Osmedeus', desc: 'Workflow engine for running recon and scanning pipelines at scale.', github: 'github · j3ssie', githubUrl: 'https://github.com/j3ssie/osmedeus', stars: '6.7k', updated: 'Nov 2026' },
      { id: '84', type: 'Framework', name: 'Axiom', desc: 'Spins up a fleet of cloud boxes and spreads your scans across them.', cmd: 'axiom-scan subs.txt -m httpx -o live.txt', github: 'github · pry0cc', githubUrl: 'https://github.com/pry0cc/axiom', stars: '4.4k', updated: 'Sep 2024' },
      { id: '85', type: 'CLI', name: 'anew', desc: 'Appends only new lines to a file. The glue for diffing recon runs.', cmd: 'subfinder -d target.com -silent | anew subs.txt', github: 'github · tomnomnom', githubUrl: 'https://github.com/tomnomnom/anew', stars: '1.7k', updated: 'Mar 2022' },
      { id: '86', type: 'CLI', name: 'notify', desc: 'Sends tool output to Slack, Discord or Telegram when something new shows up.', cmd: 'nuclei -l live.txt -silent | notify', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/notify', stars: '1.6k', updated: 'Nov 2026' },
      { id: '87', type: 'CLI', name: 'pdtm', desc: 'Installs and updates every ProjectDiscovery tool with one command.', cmd: 'pdtm -ia', github: 'github · projectdiscovery', githubUrl: 'https://github.com/projectdiscovery/pdtm', stars: '1.2k', updated: 'Dec 2026' }
    ]
  },
  {
    id: 'wordlists-payloads',
    num: '15',
    name: 'Wordlists & payloads',
    desc: 'The fuzzer is only as good as the list you feed it.',
    tools: [
      { id: '88', type: 'Wordlist', name: 'SecLists', desc: 'The standard collection: discovery paths, DNS names, params, fuzzing payloads.', github: 'github · danielmiessler', githubUrl: 'https://github.com/danielmiessler/SecLists', stars: '75.2k', updated: 'Dec 2026' },
      { id: '89', type: 'Wordlist', name: 'Assetnote Wordlists', desc: 'Wordlists generated from real internet data, refreshed regularly, including API routes.', url: 'https://wordlists.assetnote.io', urlLabel: 'wordlists.assetnote.io' },
      { id: '90', type: 'Wordlist', name: 'OneListForAll', desc: 'One combined, deduplicated wordlist for web fuzzing.', github: 'github · six2dez', githubUrl: 'https://github.com/six2dez/OneListForAll', stars: '3.3k', updated: 'Mar 2026' },
      { id: '91', type: 'Wordlist', name: 'n0kovo_subdomains', desc: 'Subdomain wordlist built from TLS certificates scraped across the IPv4 space.', github: 'github · n0kovo', githubUrl: 'https://github.com/n0kovo/n0kovo_subdomains', stars: '853', updated: 'Apr 2023' },
      { id: '92', type: 'Wordlist', name: 'PayloadsAllTheThings', desc: 'Payloads and bypasses for every major web bug class.', github: 'github · swisskyrepo', githubUrl: 'https://github.com/swisskyrepo/PayloadsAllTheThings', stars: '83.3k', updated: 'Dec 2026' }
    ]
  },
  {
    id: 'programs-learning',
    num: '16',
    name: 'Programs & learning',
    desc: 'Where to find programs with a scope, and where to learn from real reports.',
    tools: [
      { id: '93', type: 'Platform', name: 'HackerOne', desc: 'The biggest bug bounty platform. Its Hacktivity feed shows disclosed reports.', url: 'https://www.hackerone.com', urlLabel: 'hackerone.com' },
      { id: '94', type: 'Platform', name: 'Bugcrowd', desc: 'Crowdsourced programs and VDPs with clear scope pages.', url: 'https://www.bugcrowd.com', urlLabel: 'bugcrowd.com' },
      { id: '95', type: 'Platform', name: 'Intigriti', desc: 'European bug bounty platform with public programs and monthly challenges.', url: 'https://www.intigriti.com', urlLabel: 'intigriti.com' },
      { id: '96', type: 'Platform', name: 'YesWeHack', desc: 'European platform with public programs and a free training Dojo.', url: 'https://www.yeswehack.com', urlLabel: 'yeswehack.com' },
      { id: '97', type: 'Learn', name: 'PortSwigger Web Security Academy', desc: 'Free labs for every web bug class, by the makers of Burp.', url: 'https://portswigger.net/web-security', urlLabel: 'portswigger.net' },
      { id: '98', type: 'Learn', name: 'Pentester Land writeups', desc: 'Index of public bug bounty writeups, searchable by bug type and program.', url: 'https://pentester.land/writeups/', urlLabel: 'pentester.land' },
      { id: '99', type: 'Learn', name: 'Resources for beginner hunters', desc: "NahamSec's curated path of courses, tools and talks for getting started.", github: 'github · nahamsec', githubUrl: 'https://github.com/nahamsec/Resources-for-Beginner-Bug-Bounty-Hunters', stars: '12.4k', updated: 'Jul 2024' },
      { id: '100', type: 'Learn', name: 'HowToHunt', desc: 'Step-by-step methodology notes for hunting each vulnerability class.', github: 'github · KathanP19', githubUrl: 'https://github.com/KathanP19/HowToHunt', stars: '7.4k', updated: 'Oct 2026' }
    ]
  }
];

/* ---------- helpers ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function typeClass(type) {
  const t = type.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  return 'type-' + t;
}

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 1600);
}

async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (_) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }
  if (btn) {
    btn.classList.add('copied');
    const label = btn.querySelector('span');
    const prev = label ? label.textContent : null;
    if (label) label.textContent = 'copied';
    setTimeout(() => {
      btn.classList.remove('copied');
      if (label && prev) label.textContent = prev;
    }, 1200);
  }
  toast('copied to clipboard');
}

function iconCopy() {
  return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
}
function iconArrowOut() {
  return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 17L17 7M7 7h10v10"/></svg>';
}

/* ---------- pipeline ---------- */
function renderPipeline() {
  const root = $('#pipeline-list');
  root.innerHTML = PIPELINE.map(step => `
    <li class="step">
      <div class="step-num"><span>${esc(step.n)}</span></div>
      <div class="step-info">
        <h3 class="step-name">${esc(step.name)}</h3>
        <p class="step-desc">${esc(step.desc)}</p>
      </div>
      <div class="step-cmd">
        <pre><code><span class="cmd-prompt">$ </span>${esc(step.cmd)}</code></pre>
      </div>
      <div class="step-copy">
        <button class="copy-btn" type="button" data-copy="${esc(step.cmd)}" title="Copy command">
          ${iconCopy()}<span>copy</span>
        </button>
      </div>
    </li>
  `).join('');
}

/* ---------- categories / tools ---------- */
function renderFilters() {
  const bar = $('#filter-bar');
  const allBtn = bar.querySelector('[data-filter="all"]');
  // keep the "All" button, append rest
  const chips = CATEGORIES.map(cat => `
    <button class="filter-chip" data-filter="${esc(cat.id)}" type="button">
      ${esc(cat.name)} <span class="chip-n">${cat.tools.length}</span>
    </button>
  `).join('');
  allBtn.insertAdjacentHTML('afterend', chips);
}

function toolPrimaryLink(tool) {
  return tool.url || tool.githubUrl || null;
}

function renderTools() {
  const root = $('#categories');
  root.innerHTML = CATEGORIES.map(cat => {
    const toolsHtml = cat.tools.map(t => {
      const primary = toolPrimaryLink(t);
      const nameHtml = primary
        ? `<a href="${esc(primary)}" target="_blank" rel="noopener">${esc(t.name)}</a>`
        : esc(t.name);

      const metaParts = [];
      if (t.github && t.githubUrl) {
        metaParts.push(`<a href="${esc(t.githubUrl)}" target="_blank" rel="noopener">${esc(t.github)}</a>`);
      } else if (t.github) {
        metaParts.push(`<span>${esc(t.github)}</span>`);
      }
      if (t.stars) metaParts.push(`<span class="meta-star">${esc(t.stars)}</span>`);
      if (t.updated) metaParts.push(`<span class="meta-upd">${esc(t.updated)}</span>`);
      const metaHtml = metaParts.length ? `<div class="tool-meta">${metaParts.join('')}</div>` : '';

      const cmdHtml = t.cmd ? `
        <div class="cmd-block">
          <pre><code>${esc(t.cmd)}</code></pre>
          <button class="copy-btn" type="button" data-copy="${esc(t.cmd)}" title="Copy command">
            ${iconCopy()}<span>copy</span>
          </button>
        </div>` : '';

      // For Web/Dataset/Platform/Learn items that have a url label, show the link out.
      // Also show for CLI items that have url but no github (nmap, chaos, crt.sh case: crt has both cmd and url).
      let linkOut = '';
      if (t.url && t.urlLabel) {
        linkOut = `<a class="tool-link-out" href="${esc(t.url)}" target="_blank" rel="noopener">${iconArrowOut()}<span>${esc(t.urlLabel)}</span></a>`;
      } else if (t.url && !t.githubUrl && !t.cmd) {
        linkOut = `<a class="tool-link-out" href="${esc(t.url)}" target="_blank" rel="noopener">${iconArrowOut()}<span>${esc(t.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</span></a>`;
      } else if (t.url && t.cmd && !t.githubUrl) {
        // e.g. crt.sh / chaos / nmap: has cmd and a url; show link
        const label = t.urlLabel || t.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
        linkOut = `<a class="tool-link-out" href="${esc(t.url)}" target="_blank" rel="noopener">${iconArrowOut()}<span>${esc(label)}</span></a>`;
      }

      return `
        <article class="tool-row" id="tool-${esc(t.id)}">
          <div class="tool-id">${esc(t.id)}</div>
          <div class="tool-type"><span class="type-badge ${typeClass(t.type)}">${esc(t.type)}</span></div>
          <div class="tool-name-wrap">
            <h4 class="tool-name">${nameHtml}</h4>
            ${metaHtml}
          </div>
          <div class="tool-body">
            <p class="tool-desc">${esc(t.desc)}</p>
            ${cmdHtml}
            ${linkOut}
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="category is-open" id="cat-${esc(cat.id)}" data-cat="${esc(cat.id)}">
        <button class="cat-head" type="button" aria-expanded="true" aria-controls="cat-body-${esc(cat.id)}">
          <div class="cat-num">${esc(cat.num)}</div>
          <div class="cat-title-wrap">
            <h3 class="cat-title">${esc(cat.name)}</h3>
            <p class="cat-desc">${esc(cat.desc)}</p>
          </div>
          <div class="cat-count">${cat.tools.length} tools</div>
          <div class="cat-toggle" aria-hidden="true">+</div>
        </button>
        <div class="cat-body" id="cat-body-${esc(cat.id)}">
          ${toolsHtml}
        </div>
      </section>
    `;
  }).join('');
}

/* ---------- interactions ---------- */
function wireCopy() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy');
    copyText(text, btn);
  });

  const copyAll = $('#copy-all');
  copyAll.addEventListener('click', () => {
    const all = PIPELINE.map(s => s.cmd).join('\n');
    copyText(all, copyAll);
  });
}

function wireAccordion() {
  $$('.cat-head').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.closest('.category');
      const open = cat.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
}

function wireFilters() {
  const chips = $$('.filter-chip');
  const cats = $$('.category');
  const countEl = $('#visible-count');

  function apply(filter) {
    chips.forEach(ch => ch.classList.toggle('active', ch.dataset.filter === filter));
    let visibleTools = 0;
    cats.forEach(cat => {
      const match = filter === 'all' || cat.dataset.cat === filter;
      cat.hidden = !match;
      if (match) {
        visibleTools += cat.querySelectorAll('.tool-row').length;
        // When filtering to a single category, make sure it's open
        if (filter !== 'all') {
          cat.classList.add('is-open');
          const btn = cat.querySelector('.cat-head');
          if (btn) btn.setAttribute('aria-expanded', 'true');
        }
      }
    });
    countEl.textContent = String(visibleTools);
    // Scroll the tools section into view when filtering (but not on initial load)
    if (wireFilters._user) {
      const toolsSection = $('#tools');
      const topbarH = 58;
      const filterH = $('#filter-bar').offsetHeight || 0;
      const top = toolsSection.getBoundingClientRect().top + window.scrollY - topbarH - filterH - 10;
      const current = window.scrollY;
      // only scroll if we are below the tools heading
      if (current > top + 120) {
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      wireFilters._user = true;
      apply(chip.dataset.filter);
    });
  });
}

function wireToTop() {
  const btn = $('#to-top');
  const onScroll = () => {
    if (window.scrollY > 600) btn.classList.add('show');
    else btn.classList.remove('show');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  onScroll();
}

/* ---------- init ---------- */
function init() {
  renderPipeline();
  renderFilters();
  renderTools();
  wireCopy();
  wireAccordion();
  wireFilters();
  wireToTop();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
