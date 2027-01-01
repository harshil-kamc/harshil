import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, MessageCircle } from "lucide-react";
import { HARSHIL_BIO } from "../data/portfolioData";
import "./ContactSection.css";

const topics = [
  ["Opportunity", "A role or opportunity"],
  ["Collaboration", "Project collaboration"],
  ["Just hello", "Hello Harshil"],
];
const time = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" });
const { email, github, linkedin, whatsapp } = HARSHIL_BIO;
const card = ["BEGIN:VCARD","VERSION:3.0","N:Kamchetty;Harshil;;;","FN:Harshil Kamchetty",
  "EMAIL:" + email,"URL:https://harshil.is-a.dev/","END:VCARD",""].join("\r\n");

function LocalTime() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return <time dateTime={now.toISOString()}>{time.format(now)}</time>;
}

export function ContactSection() {
  const [topic, setTopic] = useState(0);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const id = setTimeout(() => setStatus(""), 2400);
    return () => clearTimeout(id);
  }, [status]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      const address = document.getElementById("contact-address");
      if (address) window.getSelection()?.selectAllChildren(address);
      setStatus("Select and copy the address");
    }
  }
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <header><b>Contact</b><span>Hyderabad, IN &nbsp; / &nbsp; <LocalTime /></span></header>
      <div className="contact-stage">
        <div id="plane-slot" aria-hidden="true" />
        <div className="contact-copy">
          <h2 id="contact-heading">Let’s talk<span>.</span></h2>
          <div className="address-row">
            <a id="contact-address" href={"mailto:" + email}>{email}</a>
            <button type="button" aria-label="Copy email address" onClick={copyEmail}>
              {status === "Copied" ? <Check size={18}/> : <Copy size={18}/>}
            </button>
            <output>{status}</output>
          </div>
          <p>What’s on your mind?</p>
          <div role="group" aria-label="Email topic">
            {topics.map(([label], i) => <button type="button" key={label} aria-pressed={topic === i}
              onClick={() => setTopic(i)}>{label}</button>)}
          </div>
          <div className="mail-actions">
            <a href={"mailto:" + email + "?subject=" + encodeURIComponent(topics[topic][1])}>Write an email <ArrowUpRight size={20}/></a>
            <a download="Harshil-Kamchetty.vcf" href={"data:text/vcard;charset=utf-8," + encodeURIComponent(card)}><Download size={16}/> Save contact</a>
          </div>
        </div>
      </div>
      <nav aria-label="Contact links">
        <a href={github} target="_blank" rel="noreferrer"><Github size={17}/>GitHub</a>
        <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/>LinkedIn</a>
        <a href={"https://wa.me/" + whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/>WhatsApp</a>
      </nav>
    </section>
  );
}
