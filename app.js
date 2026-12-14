/* Recon is the bug — toolkit data + rendering
 * Field manual checked 8 Dec 2026.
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

function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  el.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');
  el.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    el.classList.remove('show', 'opacity-100', 'translate-y-0');
    el.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
  }, 1600);
}

async function copyText(text, btn) {
  const clean = String(text).replace(/^\$\s*/, '');
  try {
    await navigator.clipboard.writeText(clean);
  } catch (_) {
    const ta = document.createElement('textarea');
    ta.value = clean;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }
  if (btn) {
    const label = btn.querySelector('[data-copy-label]') || btn.querySelector('span:last-child');
    const orig = label ? label.textContent : null;
    if (label) { label.textContent = 'Copied'; label.classList.add('copy-feedback'); }
    btn.classList.add('copy-feedback');
    setTimeout(() => {
      if (label && orig) { label.textContent = orig; label.classList.remove('copy-feedback'); }
      btn.classList.remove('copy-feedback');
    }, 1200);
  }
  toast('copied to clipboard');
}

function domainName(domain) {
  const d = (domain || '').trim() || 'target.com';
  return d.split('.')[0] || 'target';
}

function applyTargetToCommand(cmd, domain) {
  const name = domainName(domain);
  return String(cmd)
    .replaceAll('target.com', domain)
    .replaceAll('target-assets', name + '-assets')
    .replaceAll(' -k target', ' -k ' + name);
}

/* ---------- state ---------- */
const state = {
  target: 'target.com',
  stage: 'all',
  query: ''
};

function getFiltered() {
  const q = state.query.trim().toLowerCase();
  return CATEGORIES.map(cat => {
    const tools = cat.tools.filter(t => {
      const inStage = state.stage === 'all' || cat.id === state.stage;
      if (!inStage) return false;
      if (!q) return true;
      const hay = [t.id, t.type, t.name, t.desc, t.cmd || '', t.url || '', t.github || '', cat.name, cat.num].join(' ').toLowerCase();
      return hay.includes(q);
    });
    return { ...cat, tools };
  }).filter(cat => cat.tools.length > 0);
}

function totalVisible(filtered) {
  return filtered.reduce((n, c) => n + c.tools.length, 0);
}

/* ---------- render: stage rail & chips ---------- */
function renderStageNav() {
  const rail = $('#stage-rail');
  const chips = $('#stage-chips');
  const allCount = CATEGORIES.reduce((n, c) => n + c.tools.length, 0);

  const railBase = 'stage-btn js-stage-btn w-full flex items-center justify-between px-3 py-2 rounded-xs font-label text-label-md transition-colors duration-state-change gap-gutter-sm';
  const railActive = 'bg-primary text-on-primary';
  const railIdle = 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface';

  const allBtn = () => `
    <button type="button" data-stage="all" aria-pressed="${state.stage === 'all' ? 'true' : 'false'}"
      class="${railBase} ${state.stage === 'all' ? railActive : railIdle}">
      <span>All stages</span>
      <span class="tabular-nums">${allCount}</span>
    </button>`;

  const catBtns = () => CATEGORIES.map(cat => `
    <button type="button" data-stage="${esc(cat.id)}" aria-pressed="${state.stage === cat.id ? 'true' : 'false'}"
      class="${railBase} ${state.stage === cat.id ? railActive : railIdle}">
      <span class="truncate text-left">${esc(cat.num)} · ${esc(cat.name)}</span>
      <span class="tabular-nums shrink-0">${cat.tools.length}</span>
    </button>`).join('');

  if (rail) rail.innerHTML = allBtn() + catBtns();

  const chipBase = 'stage-btn js-stage-btn shrink-0 px-3 py-1.5 rounded-xs font-label text-label-sm uppercase transition-colors duration-state-change border';
  const chipActive = 'bg-primary text-on-primary border-primary';
  const chipIdle = 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface';
  if (chips) chips.innerHTML = `
    <button type="button" data-stage="all" aria-pressed="${state.stage === 'all' ? 'true' : 'false'}" class="${chipBase} ${state.stage === 'all' ? chipActive : chipIdle}">All · ${allCount}</button>
    ${CATEGORIES.map(cat => `
      <button type="button" data-stage="${esc(cat.id)}" aria-pressed="${state.stage === cat.id ? 'true' : 'false'}" class="${chipBase} ${state.stage === cat.id ? chipActive : chipIdle}">${esc(cat.num)} ${esc(cat.name)}</button>
    `).join('')}
  `;

  $$('.js-stage-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.stage = btn.getAttribute('data-stage') || 'all';
      renderStageNav();
      renderTools();
    });
  });
}

function typeBadgeClass(type) {
  const t = String(type).toLowerCase();
  if (t === 'cli') return 'text-on-surface bg-surface-container-high border border-outline';
  if (t === 'web') return 'text-on-primary bg-primary';
  if (t === 'dataset') return 'text-primary bg-surface-container-high border border-outline';
  if (t === 'framework') return 'text-on-surface bg-surface-container-high border border-outline';
  if (t === 'app') return 'text-on-surface bg-surface-container-high border border-outline';
  if (t === 'wordlist') return 'text-on-surface bg-surface-container-high border border-outline';
  if (t === 'platform') return 'text-primary bg-surface-container-high border border-outline';
  if (t === 'learn') return 'text-on-surface bg-surface-container-high border border-outline';
  if (t === 'burp ext') return 'text-primary bg-surface-container-high border border-outline';
  return 'text-on-surface bg-surface-container-high border border-outline';
}

function renderToolCard(tool, cat) {
  const domain = state.target;
  const cmd = tool.cmd ? applyTargetToCommand(tool.cmd, domain) : null;
  const primary = tool.url || tool.githubUrl || null;
  const nameHtml = primary
    ? `<a href="${esc(primary)}" target="_blank" rel="noopener" class="hover:text-primary transition-colors duration-state-change">${esc(tool.name)}</a>`
    : esc(tool.name);

  const metaParts = [];
  if (tool.github) metaParts.push(esc(tool.github));
  if (tool.stars) metaParts.push(`${esc(tool.stars)} stars`);
  if (tool.updated) metaParts.push(`upd ${esc(tool.updated)}`);
  if (!tool.github && !tool.stars && !tool.updated && tool.urlLabel) metaParts.push(esc(tool.urlLabel));
  const metaHtml = metaParts.length
    ? `<span data-design-text-token="label-sm" class="font-label text-label-sm text-on-surface-variant">${metaParts.join(' · ')}</span>`
    : `<span data-design-text-token="label-sm" class="font-label text-label-sm text-on-surface-variant uppercase">${esc(cat.name)}</span>`;

  const cmdBlock = cmd ? `
    <div class="flex items-center justify-between gap-gutter-md bg-surface-container-low border border-outline-variant px-gutter-md py-2.5 rounded-xs">
      <code class="js-tool-cmd tool-cmd font-label text-label-md text-primary overflow-x-auto whitespace-nowrap min-w-0" data-template="${esc(tool.cmd)}">${esc(cmd)}</code>
      <button type="button" class="js-copy-cmd shrink-0 inline-flex items-center gap-gutter-xs px-2.5 py-1 bg-surface-container-high border border-outline rounded-xs font-label text-label-sm text-on-surface uppercase hover:border-primary transition-colors duration-state-change">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">content_copy</span>
        <span data-copy-label>Copy</span>
      </button>
    </div>` : '';

  let linkBlock = '';
  if (!cmd && tool.url) {
    const label = tool.urlLabel || tool.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    linkBlock = `
    <div class="flex items-center justify-between gap-gutter-md bg-surface-container-low border border-outline-variant px-gutter-md py-2.5 rounded-xs">
      <span class="font-label text-label-md text-primary truncate">${esc(label)}</span>
      <a href="${esc(tool.url)}" target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-gutter-xs px-2.5 py-1 bg-surface-container-high border border-outline rounded-xs font-label text-label-sm text-on-surface uppercase hover:border-primary transition-colors duration-state-change">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">open_in_new</span>
        <span>Open</span>
      </a>
    </div>`;
  } else if (cmd && tool.url) {
    const label = tool.urlLabel || tool.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    linkBlock = `
    <div class="flex items-center justify-between gap-gutter-md px-0.5">
      <a href="${esc(tool.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-state-change min-w-0 uppercase">
        <span class="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">open_in_new</span>
        <span class="truncate">${esc(label)}</span>
      </a>
      ${tool.githubUrl ? `<a href="${esc(tool.githubUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-state-change shrink-0 uppercase"><span>GitHub</span><span class="material-symbols-outlined text-body-md" aria-hidden="true">north_east</span></a>` : ''}
    </div>`;
  } else if (!cmd && tool.githubUrl) {
    linkBlock = `
    <div class="flex items-center justify-between gap-gutter-md bg-surface-container-low border border-outline-variant px-gutter-md py-2.5 rounded-xs">
      <span class="font-label text-label-md text-primary truncate">${esc((tool.github || 'github').replace('github · ', ''))}</span>
      <a href="${esc(tool.githubUrl)}" target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-gutter-xs px-2.5 py-1 bg-surface-container-high border border-outline rounded-xs font-label text-label-sm text-on-surface uppercase hover:border-primary transition-colors duration-state-change">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">open_in_new</span>
        <span>Open</span>
      </a>
    </div>`;
  }

  return `
    <article class="tool-card bg-surface border border-outline-variant rounded-xs p-gutter-lg flex flex-col gap-gutter-md transition-colors duration-state-change hover:border-primary" data-stage="${esc(cat.id)}" data-tool-id="${esc(tool.id)}">
      <header class="flex flex-wrap items-start justify-between gap-gutter-md">
        <div class="flex items-center gap-3 min-w-0 flex-wrap">
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-on-surface-variant tabular-nums">${esc(tool.id)}</span>
          <span class="px-2 py-0.5 rounded-xs font-label text-label-sm uppercase ${typeBadgeClass(tool.type)}" data-design-text-token="label-sm">${esc(tool.type.toUpperCase())}</span>
          <h4 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface">${nameHtml}</h4>
        </div>
        ${metaHtml}
      </header>
      <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-variant">${esc(tool.desc)}</p>
      ${cmdBlock}
      ${linkBlock}
    </article>`;
}

function renderTools() {
  const container = $('#tool-cards-container');
  const filtered = getFiltered();
  const visible = totalVisible(filtered);

  // Banner
  const stage = state.stage === 'all' ? null : CATEGORIES.find(c => c.id === state.stage);
  $('#stage-index-label').textContent = stage ? `STAGE ${stage.num}` : 'ALL STAGES';
  $('#stage-title-label').textContent = stage ? stage.name : 'All tools';
  $('#stage-desc-label').textContent = stage ? stage.desc : 'Browse the full toolkit across all 16 recon stages.';
  const countBadge = $('#stage-count-badge');
  if (countBadge) countBadge.textContent = `${visible} tool${visible === 1 ? '' : 's'}`;
  const vis = $('#visible-count-pill');
  if (vis) vis.textContent = `${visible} / 100`;
  const tkCount = $('#toolkit-count-badge');
  if (tkCount) tkCount.textContent = `${visible} / 100`;

  if (visible === 0) {
    container.innerHTML = `
      <div class="bg-surface border border-outline-variant rounded-xs p-gutter-xl flex flex-col gap-gutter-sm">
        <span class="font-label text-label-md text-primary uppercase">No matches</span>
        <p class="font-body text-body-md text-on-surface-variant">Nothing matched "<span class="text-on-surface">${esc(state.query)}</span>" in this view. Clear the search or switch stage.</p>
      </div>`;
    return;
  }

  // Render grouped by category (keeps context), but only categories that have matches
  container.innerHTML = filtered.map(cat => {
    const showCatHeader = state.stage === 'all' || filtered.length > 1;
    const header = showCatHeader ? `
      <div class="flex items-center gap-gutter-md pt-gutter-sm">
        <span class="font-label text-label-sm text-primary tabular-nums">${esc(cat.num)}</span>
        <span class="font-label text-label-lg text-on-surface uppercase">${esc(cat.name)}</span>
        <span class="font-label text-label-sm text-on-surface-variant tabular-nums">${cat.tools.length}</span>
        <span class="flex-1 h-px bg-outline-variant"></span>
      </div>` : '';
    return header + cat.tools.map(t => renderToolCard(t, cat)).join('');
  }).join('');

  // wire copy buttons on tool cards
  $$('.js-copy-cmd', container).forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.parentElement.querySelector('.js-tool-cmd');
      if (!code) return;
      copyText(code.textContent, btn);
    });
  });
}

/* ---------- pipeline & target ---------- */
function updateTarget(raw) {
  state.target = (raw || '').trim() || 'target.com';
  $$('.js-target-domain').forEach(el => { el.textContent = state.target; });

  // keep all target inputs in sync
  $$('.target-domain-input, #target-input, #hero-target-input').forEach(inp => {
    if (inp && inp.value !== state.target) inp.value = state.target;
  });

  // pipeline command templates
  $$('.js-cmd-code[data-template], .pipeline-cmd[data-template]').forEach(el => {
    const tpl = el.getAttribute('data-template');
    const rendered = tpl.replace(/\{\{TARGET\}\}/g, state.target).replace(/\{\{TARGET_NAME\}\}/g, domainName(state.target));
    el.textContent = el.classList.contains('pipeline-cmd') ? '$ ' + rendered : rendered;
  });

  // hero preview
  updateHeroPreview();
  // tool cards
  renderTools();
}

function getActivePipelineCommands() {
  const lines = [];
  const rows = $$('#pipeline-steps-list .pipeline-step');
  const items = rows.length ? rows : $$('#pipeline-steps-list [data-step]');
  items.forEach(row => {
    const cb = row.querySelector('.js-step-toggle') || (row.matches && row.matches('.js-step-toggle') ? row : null);
    const code = row.querySelector('.js-cmd-code') || row.querySelector('.pipeline-cmd');
    if (cb && cb.checked && code) lines.push(code.textContent.replace(/^\$\s*/, ''));
  });
  return lines;
}

function updateHeroPreview() {
  const lines = getActivePipelineCommands();
  const preview = $('#hero-script-preview') || $('#hero-chain-preview');
  if (preview) preview.textContent = lines.join('\n') || '# Select at least one pipeline step below';
  const count = lines.length;
  const counter = $('#hero-step-count') || $('#hero-chain-count');
  if (counter) counter.textContent = `${count} / 6 enabled`;
  // also update "Copy all" label count
  const copyAllLabel = $('#copy-all-steps-label');
  if (copyAllLabel) copyAllLabel.textContent = `Copy all ${count} step${count === 1 ? '' : 's'}`;
}

function wirePipeline() {
  // per-step copy
  $$('.js-copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const codeEl = btn.closest('div').querySelector('.js-cmd-code') || btn.parentElement.querySelector('.js-cmd-code');
      if (!codeEl) return;
      copyText(codeEl.textContent, btn);
    });
  });

  // toggles
  $$('.js-step-toggle').forEach(cb => cb.addEventListener('change', updateHeroPreview));

  // copy all
  const copyAll = $('#copy-all-pipeline') || $('#copy-all-steps-btn');
  if (copyAll) {
    copyAll.addEventListener('click', () => {
      const lines = getActivePipelineCommands();
      copyText(lines.join('\n') || '# no steps selected', copyAll);
    });
  }

  // hero copy
  const heroCopy = $('#copy-hero-script') || $('#copy-chain-btn');
  if (heroCopy) {
    heroCopy.addEventListener('click', () => {
      const lines = getActivePipelineCommands();
      copyText(lines.join('\n') || '# no steps selected', heroCopy);
    });
  }
}

function wireTarget() {
  const inputs = $$('.target-domain-input, #target-input, #hero-target-input');
  inputs.forEach(input => {
    input.addEventListener('input', (e) => updateTarget(e.target.value));
  });
}

function wireSearch() {
  const input = $('#toolkit-search');
  if (!input) return;
  input.addEventListener('input', (e) => {
    state.query = e.target.value || '';
    renderTools();
  });
}

/* ---------- follow modal ---------- */
function wireFollowModal() {
  // New startup modal (from redesign)
  const ghModal = document.getElementById('github-welcome-modal');
  const ghClose = document.getElementById('close-github-modal');
  const ghDismiss = document.getElementById('dismiss-github-modal');
  const ghReopen = document.getElementById('reopen-github-modal-btn');
  const SEEN_KEY = 'recon_follow_modal_seen_v1';

  function openGh() {
    if (!ghModal) return;
    ghModal.classList.remove('hidden');
    ghModal.classList.add('flex');
    ghModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeGh(markSeen) {
    if (!ghModal) return;
    ghModal.classList.add('hidden');
    ghModal.classList.remove('flex');
    ghModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (markSeen) {
      try { localStorage.setItem(SEEN_KEY, '1'); } catch (_) {}
    }
  }

  if (ghModal) {
    if (ghClose) ghClose.addEventListener('click', () => closeGh(true));
    if (ghDismiss) ghDismiss.addEventListener('click', () => closeGh(true));
    if (ghReopen) ghReopen.addEventListener('click', openGh);
    ghModal.addEventListener('click', (e) => { if (e.target === ghModal) closeGh(true); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !ghModal.classList.contains('hidden')) closeGh(true);
    });
    // First visit: show once
    let seen = false;
    try { seen = localStorage.getItem(SEEN_KEY) === '1'; } catch (_) {}
    if (!seen) openGh();
  }

  // Legacy modal support (older markup)
  const modal = document.getElementById('follow-modal');
  const openBtn = document.getElementById('open-follow-modal');
  const closeBtn = document.getElementById('close-follow-modal');
  const dismissBtn = document.getElementById('dismiss-follow-modal');
  const backdrop = document.getElementById('follow-modal-backdrop');
  if (!modal) return;

  function open() {
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openBtn) openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (dismissBtn) dismissBtn.addEventListener('click', close);
  if (backdrop) backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) close();
  });
}

/* ---------- init ---------- */

/* ---------- ascii hero animation (from source video) ---------- */
async function initAsciiHero() {
  const canvas = document.getElementById('ascii-hero');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  if (typeof ASCII_HERO_B64 === 'undefined' || typeof ASCII_HERO_META === 'undefined') return;

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function gunzip(bytes) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('DecompressionStream not supported');
    }
    const ds = new DecompressionStream('gzip');
    const stream = new Blob([bytes]).stream().pipeThrough(ds);
    const ab = await new Response(stream).arrayBuffer();
    return new TextDecoder().decode(ab);
  }

  let frames = [];
  try {
    const bytes = b64ToBytes(ASCII_HERO_B64);
    const text = await gunzip(bytes);
    frames = text.split('\n---FRAME---\n');
  } catch (err) {
    // fallback: show nothing animated, just a static label
    ctx.fillStyle = '#060A0D';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#7DD3FC';
    ctx.font = '14px "IBM Plex Mono", monospace';
    ctx.fillText('[ascii feed unavailable]', 20, 40);
    return;
  }

  const meta = ASCII_HERO_META;
  const cols = meta.cols || 96;
  const rows = meta.rows || 36;
  const fps = meta.fps || 12;

  let W = 0, H = 0, dpr = 1, fontSize = 10, offX = 0, offY = 0;
  let idx = 0;
  let raf = 0;
  let running = false;
  let last = 0;
  const interval = 1000 / fps;

  function resize() {
    dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    const rect = canvas.getBoundingClientRect();
    W = Math.floor(rect.width);
    H = Math.floor(rect.height);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // fit the grid into the canvas
    const charW = (W - 16) / cols;
    fontSize = Math.max(7, Math.min(14, charW / 0.62));
    const lineH = fontSize * 1.05;
    const gridW = cols * fontSize * 0.62;
    const gridH = rows * lineH;
    offX = Math.max(8, (W - gridW) / 2);
    offY = Math.max(8, (H - gridH) / 2);
  }

  function drawFrame(frameText) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#060A0D';
    ctx.fillRect(0, 0, W, H);

    ctx.font = `${fontSize}px "IBM Plex Mono", monospace`;
    ctx.textBaseline = 'top';

    const lines = frameText.split('\n');
    const lineH = fontSize * 1.05;
    const charW = fontSize * 0.62;

    for (let r = 0; r < lines.length; r++) {
      const line = lines[r];
      for (let c = 0; c < line.length; c++) {
        const ch = line[c];
        if (ch === ' ') continue;
        // color by density
        if (ch === '@' || ch === '%' || ch === '#') ctx.fillStyle = 'rgba(165, 243, 252, 0.95)';
        else if (ch === '*' || ch === '+' || ch === '=') ctx.fillStyle = 'rgba(125, 211, 252, 0.88)';
        else if (ch === '-' || ch === ':') ctx.fillStyle = 'rgba(94, 234, 212, 0.78)';
        else if (ch === '.' ) ctx.fillStyle = 'rgba(94, 234, 212, 0.55)';
        else ctx.fillStyle = 'rgba(125, 211, 252, 0.35)';
        ctx.fillText(ch, offX + c * charW, offY + r * lineH);
      }
    }

    // scanlines
    ctx.fillStyle = 'rgba(125, 211, 252, 0.025)';
    for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1);

    // vignette
    const grad = ctx.createRadialGradient(W*0.5, H*0.45, Math.min(W,H)*0.15, W*0.5, H*0.5, Math.max(W,H)*0.7);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  function tick(ts) {
    if (!running) return;
    if (!last) last = ts;
    const delta = ts - last;
    if (delta >= interval) {
      last = ts - (delta % interval);
      drawFrame(frames[idx]);
      idx = (idx + 1) % frames.length;
    }
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (running || frames.length === 0) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  resize();
  drawFrame(frames[0]);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduce.matches) start();
  reduce.addEventListener?.('change', (e) => {
    if (e.matches) { stop(); drawFrame(frames[0]); }
    else start();
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { if (!reduce.matches) start(); }
        else stop();
      });
    }, { threshold: 0.05 });
    io.observe(canvas);
  }

  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { resize(); drawFrame(frames[idx % frames.length]); }, 120);
  });
}

/* ---------- init ---------- */

/* ---------- ascii hero animation ---------- */
function initAsciiHero() {
  const canvas = document.getElementById('ascii-hero');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const chars = '.,-~:;=!*#$@';
  let W = 0, H = 0, dpr = 1, fontSize = 12, cols = 0, rows = 0;
  let A = 0, B = 0;
  let raf = 0;
  let running = false;

  function resize() {
    dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    const rect = canvas.getBoundingClientRect();
    W = Math.floor(rect.width);
    H = Math.floor(rect.height);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fontSize = W < 480 ? 10 : 12;
    cols = Math.floor(W / (fontSize * 0.62));
    rows = Math.floor(H / (fontSize * 1.05));
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    // subtle vignette background
    ctx.fillStyle = '#060A0D';
    ctx.fillRect(0, 0, W, H);

    const zbuf = new Array(cols * rows).fill(0);
    const out = new Array(cols * rows).fill(' ');
    const lum = new Array(cols * rows).fill(0);

    const R1 = 1;
    const R2 = 2;
    const K2 = 5;
    const K1 = Math.min(W, H) * 0.35 * (fontSize / 12) / 1.8;
    const K1b = K1 * 0.9;

    for (let theta = 0; theta < 6.283; theta += 0.07) {
      const ct = Math.cos(theta), st = Math.sin(theta);
      for (let phi = 0; phi < 6.283; phi += 0.02) {
        const cp = Math.cos(phi), sp = Math.sin(phi);
        const ox = R2 + R1 * ct;
        const oy = R1 * st;

        const x = ox * (Math.cos(B) * cp + Math.sin(A) * Math.sin(B) * sp) - oy * Math.cos(A) * Math.sin(B);
        const y = ox * (Math.sin(B) * cp - Math.sin(A) * Math.cos(B) * sp) + oy * Math.cos(A) * Math.cos(B);
        const z = K2 + Math.cos(A) * ox * sp + oy * Math.sin(A);
        const ooz = 1 / z;

        const xp = Math.floor(cols / 2 + K1 * ooz * x);
        const yp = Math.floor(rows / 2 - K1b * ooz * y);

        const L = cp * ct * Math.sin(B) - Math.cos(A) * ct * sp - Math.sin(A) * st + Math.cos(B) * (Math.cos(A) * st - ct * Math.sin(A) * sp);
        if (L > 0 && xp >= 0 && xp < cols && yp >= 0 && yp < rows) {
          const idx = xp + yp * cols;
          if (ooz > zbuf[idx]) {
            zbuf[idx] = ooz;
            const li = Math.min(chars.length - 1, Math.floor(L * 8));
            out[idx] = chars[li];
            lum[idx] = L;
          }
        }
      }
    }

    ctx.font = `${fontSize}px "IBM Plex Mono", monospace`;
    ctx.textBaseline = 'top';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = c + r * cols;
        const ch = out[idx];
        if (ch === ' ') continue;
        const l = lum[idx];
        const alpha = 0.25 + Math.min(0.75, l * 0.6);
        // cyan gradient by luminance
        if (l > 1.0) ctx.fillStyle = `rgba(165, 243, 252, ${alpha})`;
        else if (l > 0.6) ctx.fillStyle = `rgba(125, 211, 252, ${alpha})`;
        else ctx.fillStyle = `rgba(94, 234, 212, ${alpha * 0.85})`;
        ctx.fillText(ch, c * fontSize * 0.62, r * fontSize * 1.05);
      }
    }

    // overlay scanline hint
    ctx.fillStyle = 'rgba(125, 211, 252, 0.03)';
    for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1);

    A += 0.018;
    B += 0.008;
  }

  function loop() {
    if (!running) return;
    frame();
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  resize();
  frame(); // draw one static frame

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduce.matches) start();

  reduce.addEventListener?.('change', (e) => {
    if (e.matches) { stop(); frame(); }
    else start();
  });

  // pause when offscreen
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { if (!reduce.matches) start(); }
        else stop();
      });
    }, { threshold: 0.05 });
    io.observe(canvas);
  }

  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { resize(); frame(); }, 120);
  });
}
function init() {
  renderStageNav();
  renderTools();
  wirePipeline();
  wireTarget();
  wireSearch();
  wireFollowModal();
  // Frame-based hero only if the old canvas exists (redesign uses procedural inline hero)
  if (document.getElementById('ascii-hero')) initAsciiHero();
  // initial target sync (normalize templates/preview/tools)
  const input = $('#target-input') || document.querySelector('.target-domain-input');
  const initial = (input && input.value && input.value.trim()) ? input.value.trim() : 'target.com';
  updateTarget(initial);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
