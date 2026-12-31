import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { ThemeDots } from "@/components/theme-dots"

export const metadata: Metadata = { title: "Building a Raspberry Pi skincare station | Tiger McDaniel", description: "Hardware, code, and lessons learned from a compact touchscreen routine tracker." }
const parts = [
  {name:"Raspberry Pi 3 Model A+", detail:"My original board, with 512 MB RAM and integrated Wi-Fi.", url:"https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/", shop:"https://www.amazon.com/s?k=Raspberry+Pi+3+Model+A%2B+512MB", label:"Amazon search"},
  {name:"Hosyond 7-inch IPS DSI touchscreen", detail:"The exact original 800 × 480 capacitive touchscreen.", url:"https://manuals.plus/hosyond/b0d3qb7x4z-7-inch-touchscreen-ips-dsi-display-manual", shop:"https://www.amazon.com/dp/B0D3QB7X4Z", label:"Amazon product"},
  {name:"32 GB microSD card and adapter", detail:"Class 10 or better; a card reader is useful for flashing the OS.", shop:"https://www.amazon.com/s?k=SanDisk+Ultra+32GB+microSD+SD+adapter", label:"Amazon search"},
  {name:"5 V / 2.5 A micro-USB power supply", detail:"For Pi 3 A+. Match the supply to your specific board.", shop:"https://www.amazon.com/s?k=Raspberry+Pi+3+5V+2.5A+micro+USB+power+supply", label:"Amazon search"},
  {name:"Mounting hardware and enclosure", detail:"Use the supplied DSI ribbon and standoffs; check fit and screw size. An enclosure is optional.", shop:"https://www.amazon.com/s?k=M2.5+nylon+standoff+kit", label:"Amazon search"},
]
const sampleData = JSON.stringify({version:1,timezone:"America/Los_Angeles",days:[{date:"2027-01-01",morning:["Cleanser","Moisturizer","Sunscreen"],evening:["Cleanser","Moisturizer"]}]},null,2)
const example = "<!doctype html>\n<html lang=\"en\">\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Daily Routines</title>\n<style>\n  body { margin:0; padding:16px; background:#101010; color:#f4f4f4; font:18px system-ui; }\n  main { display:grid; grid-template-columns:1fr 1fr; gap:12px; }\n  section { padding:12px; border-radius:12px; background:#202020; }\n  label { display:flex; align-items:center; gap:12px; min-height:44px; }\n  input { width:24px; height:24px; accent-color:#82d7a5; }\n  button { padding:10px 14px; min-height:44px; }\n  @media(max-width:520px) { main { grid-template-columns:1fr; } }\n</style>\n<h1>Daily Routines</h1>\n<p id=\"date\"></p><button id=\"refresh\">Refresh</button><p id=\"status\" role=\"status\"></p>\n<main><section><h2>Morning</h2><div id=\"morning\"></div></section>\n<section><h2>Evening</h2><div id=\"evening\"></div></section></main>\n<script>\nconst tz = 'America/Los_Angeles';\nconst defaults = {morning:['Cleanser','Moisturizer','Sunscreen'], evening:['Cleanser','Moisturizer']};\nconst key = 'routine-demo-v1';\nfunction today() {\n  const p = Object.fromEntries(new Intl.DateTimeFormat('en', {timeZone:tz, year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts().map(p => [p.type,p.value]));\n  return p.year+'-'+p.month+'-'+p.day;\n}\nlet state = {date:'', checked:{}};\ntry { state = JSON.parse(localStorage.getItem(key)) || state; } catch {}\nlet plan = defaults;\nfunction render() {\n  document.getElementById('date').textContent = state.date;\n  for (const period of ['morning','evening']) {\n    const list = document.getElementById(period);\n    list.replaceChildren();\n    plan[period].forEach((name,index) => {\n      const id = JSON.stringify([period,index,name]);\n      const label = document.createElement('label');\n      const check = document.createElement('input');\n      check.type='checkbox'; check.checked=!!state.checked[id];\n      check.onchange=() => {state.checked[id]=check.checked; localStorage.setItem(key,JSON.stringify(state));};\n      label.append(check, document.createTextNode(name)); list.append(label);\n    });\n  }\n}\nasync function load() {\n  const date = today();\n  if(state.date !== date) state = {date,checked:{}};\n  const status = document.getElementById('status');\n  try {\n    const response=await fetch('data.json',{cache:'no-store'});\n    if(!response.ok) throw Error('Data unavailable');\n    const data=await response.json();\n    const day=data.days.find(d=>d.date===date);\n    plan=Object.fromEntries(['morning','evening'].map(p=>[p,Array.isArray(day?.[p])?day[p]:defaults[p]]));\n    status.textContent=day?'Today’s routine':'Using default routine';\n  } catch {plan=defaults; status.textContent='Data unavailable; using defaults';}\n  localStorage.setItem(key,JSON.stringify(state)); render();\n}\ndocument.getElementById('refresh').onclick=load;\nload(); setInterval(()=>{if(state.date!==today())load();},30000);\n</script>\n</html>"
const service = "[Unit]\nDescription=Local routine server\n\n[Service]\nUser=YOUR_USERNAME\nWorkingDirectory=/home/YOUR_USERNAME/mirror-app\nExecStart=/usr/bin/python3 -m http.server 8000 --bind 127.0.0.1\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target"
const Heading = ({children}: {children:React.ReactNode}) => <h2 className="mt-12 mb-4 text-2xl font-bold text-foreground">{children}</h2>
const Code = ({name,children}: {name:string,children:string}) => <figure className="my-6 min-w-0 rounded-lg border border-border bg-card"><figcaption className="border-b border-border px-4 py-2 font-mono text-xs text-muted-foreground">{name}</figcaption><pre tabIndex={0} className="overflow-x-auto px-4 py-4 font-mono text-xs leading-relaxed text-foreground sm:text-sm"><code>{children}</code></pre></figure>
export default function SkincareStationTutorial(){
 return <main className="mx-auto max-w-3xl px-6 py-12 sm:py-20">
  <div className="mb-12 flex items-center justify-between gap-4"><Link href="/#projects" className="inline-flex items-center gap-2 font-mono text-sm text-primary"><ArrowLeft className="h-4 w-4"/> Back to projects</Link><ThemeDots layout="horizontal"/></div>
  <article className="min-w-0">
   <p className="mb-3 font-mono text-sm text-primary">Build notes / 2025</p>
   <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Building a Raspberry Pi skincare station</h1>
   <p className="mb-8 font-mono text-xs text-muted-foreground">Raspberry Pi · Linux · HTML/CSS/JavaScript · Chromium · systemd</p>
   <div className="space-y-4 border-t border-border pt-6 text-base leading-relaxed text-muted-foreground">
    <p>I wanted a skincare routine I could actually follow without looking at my phone. The idea was simple: a touchscreen that sits where I get ready, shows the right morning and evening steps for the day, and lets me check them off as I go. I originally imagined a smart mirror, but started with the touchscreen itself.</p>
    <p>The fun engineering constraint was fitting that experience on a 7-inch display and a Pi with only 512 MB of RAM. The first working version used a lightweight local web app instead of a cloud backend.</p>
    <Heading>01. The hardware</Heading>
    <div className="grid gap-3 sm:grid-cols-2">{parts.map(part=><div key={part.name} className="rounded-lg border border-border bg-card p-4"><h3 className="font-semibold text-foreground">{part.name}</h3><p className="my-2 text-sm">{part.detail}</p><div className="flex flex-wrap gap-3 text-sm"><a className="text-primary underline underline-offset-4" href={part.shop} target="_blank" rel="noreferrer">{part.label} ↗</a>{part.url && <a className="underline underline-offset-4" href={part.url} target="_blank" rel="noreferrer">Specs ↗</a>}</div></div>)}</div>
    <p className="text-sm">The screen is the exact product I used. Other Amazon links are searches for compatible parts, not verified order receipts. A newer Pi is fine if the ribbon, power supply, and mount match your board.</p>
    <Heading>02. Assemble and boot</Heading>
    <p>Disconnect power while assembling. Attach the DSI ribbon using the display manual, mount the board on the supplied hardware, and follow the manual for power wiring. Do not sharply fold the ribbon or mix up DSI and CSI ports. Test the display and touch response before enclosing it. Keep electronics dry and ventilated.</p>
    <p>Install <a className="text-primary underline" href="https://www.raspberrypi.com/software/">Raspberry Pi Imager</a>, choose the appropriate OS image, and configure Wi-Fi, hostname, time zone, username and SSH with a public key. Writing the OS erases the selected card. After first boot, connect from your computer:</p>
    <Code name="Terminal">{"ssh YOUR_USERNAME@skincare-pi.local\nsudo apt update\nmkdir -p ~/mirror-app\ncd ~/mirror-app"}</Code>
    <Heading>03. Separate the data from the interface</Heading>
    <p>Two files are enough. The HTML contains the interface and checklist state; the JSON contains the daily routine. I can change the plan without changing the UI. This example uses neutral sample data; change the date to today and add your own steps.</p>
    <Code name="data.json">{sampleData}</Code>
    <Heading>04. Build the daily checklist</Heading>
    <p>My original used vanilla JavaScript, localStorage, editable morning/evening checklists, a manual Refresh button and a date-based reset. This simplified reconstruction keeps same-day checkmarks when unchanged steps are refreshed, and starts fresh when the local date changes. It is a checklist, not a skincare recommendation engine.</p>
    <Code name="index.html">{example}</Code>
    <Heading>05. Serve it over localhost</Heading>
    <p>One memorable bug: opening the HTML directly from disk prevented the browser from fetching the JSON. The app quietly showed its fallback routine instead. Serving the files locally solved it.</p>
    <Code name="Terminal">{"cd ~/mirror-app\npython3 -m json.tool data.json >/dev/null\npython3 -m http.server 8000 --bind 127.0.0.1"}</Code>
    <p>Open http://127.0.0.1:8000 in Chromium on the Pi. Check a box, reload it, edit today's JSON, and use Refresh. On your laptop, use the browser's responsive mode at 800 × 480 to test layouts before deploying.</p>
    <Heading>06. Launch automatically</Heading>
    <p>My original setup used a minimal X session, Matchbox, Chromium kiosk mode, and systemd. To start the web server on boot, create this service, replacing YOUR_USERNAME with your Imager username.</p>
    <Code name="/etc/systemd/system/mirror-http.service">{service}</Code>
    <Code name="Terminal">{"sudo systemctl daemon-reload\nsudo systemctl enable --now mirror-http.service\nsystemctl status mirror-http.service --no-pager"}</Code>
    <p>In a graphical session, start Chromium with the command below. Use the appropriate desktop autostart setup from the <a className="text-primary underline" href="https://www.raspberrypi.com/tutorials/how-to-use-a-raspberry-pi-in-kiosk-mode/">official kiosk tutorial</a>. A persistent browser profile saves checkmarks across reboot; my original temporary profile intentionally cleared them at boot.</p>
    <Code name="Kiosk launch">{"chromium --kiosk --no-first-run --noerrdialogs \\\n  --user-data-dir=\"$HOME/.config/routine-kiosk\" \\\n  http://127.0.0.1:8000"}</Code>
    <p>Test the command in the graphical session, then reboot and verify the app opens automatically.</p>
    <Heading>07. What I learned</Heading>
    <ul className="list-disc space-y-2 pl-6"><li>Get the physical device working before optimizing the enclosure.</li><li>Separate routine data from presentation.</li><li>Local HTTP is enough; validate JSON if new entries don't show up.</li><li>Develop for the actual display resolution and touch target size.</li><li>Design around fragile hardware: cable strain relief and access to the board matter.</li></ul>
    <Heading>What's next</Heading>
    <p>I'd love to add Routine, Cabinet and Upcoming Treatments tabs, morning/evening views, and light/dark mode. I also want to make the routine builder usable on phones without any hardware. These are ideas for the next iteration, not features of the original.</p>
   </div>
  </article>
  <Link href="/#projects" className="mt-12 inline-flex items-center gap-2 font-mono text-sm text-primary"><ArrowLeft className="h-4 w-4"/> Back to projects</Link>
 </main>
}
