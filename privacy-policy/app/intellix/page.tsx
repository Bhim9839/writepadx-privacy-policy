import Image from "next/image";

const assetPath = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

type PolicySection = {
  id: string;
  number: string;
  title: string;
  description: string;
  paragraphs: string[];
  bullets?: string[];
};

const policySections: PolicySection[] = [
  {
    id: "overview",
    number: "01",
    title: "The short version",
    description:
      "Intellix is a mobile code editor with file access, terminal tools, network features, and advertising.",
    paragraphs: [
      "Intellix is a code editor and terminal app for creating and editing code, working with files, and using connected development tools. This policy explains information that may be involved when you use its editing, storage, network, plugin, and advertising features.",
      "Code and project files may contain personal or confidential information, including credentials. Review what you open, share, send to a remote service, or make available to a plugin before proceeding.",
    ],
  },
  {
    id: "editor",
    number: "02",
    title: "Code, files & editor features",
    description:
      "Work with code and project files in locations you choose.",
    paragraphs: [
      "When you create or edit code, Intellix processes the text and files needed to provide its editor and related tools. The app can open files you select or authorize and may provide features such as previews, a terminal, and plugins.",
      "What happens to files depends on where they are stored and which features or integrations you use. This policy does not claim that all content stays on the device or that it is uploaded by default.",
    ],
  },
  {
    id: "permissions",
    number: "03",
    title: "Device permissions",
    description:
      "Storage, network, notification, background-task, and vibration permissions support editor features.",
    paragraphs: [
      "The Android app declares the permissions below. Intellix requests storage permissions on Android versions below Android 13 (API 33); on newer versions, file access follows Android's newer storage controls and the locations you select. The app also requests notification permission where supported. Other declared permissions support networking, terminal tasks, or app feedback and do not necessarily show a runtime prompt.",
      "You can review or change runtime permissions in your device settings. Denying or restricting a permission may limit the related feature.",
    ],
    bullets: [
      "READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE — on supported older Android versions, allow access needed to browse, open, edit, and save files. Access on newer Android versions is governed by newer storage controls and user-selected locations.",
      "INTERNET — allows network connections for online features such as remote services and for requesting and displaying ads.",
      "ACCESS_NETWORK_STATE — lets the app and its network components check connectivity status.",
      "POST_NOTIFICATIONS — allows notifications, including status notifications for ongoing terminal tasks, on Android versions that require notification permission.",
      "FOREGROUND_SERVICE and FOREGROUND_SERVICE_SPECIAL_USE — allow the terminal to run an ongoing task as a foreground service when you use that feature.",
      "WAKE_LOCK — can keep the device awake while an ongoing terminal task needs it, when that feature is enabled.",
      "VIBRATE — allows vibration for feedback where the app or a feature uses it.",
    ],
  },
  {
    id: "advertising",
    number: "04",
    title: "Advertising & internet access",
    description:
      "Intellix includes Google Mobile Ads; connected features may also make network requests.",
    paragraphs: [
      "The Android app includes the Google Mobile Ads SDK. When an ad is requested or displayed, Google and its advertising partners may process information needed to serve, measure, or protect ads, such as an IP address, device or advertising identifiers, ad interactions, and diagnostics.",
      "Intellix also has features that can connect to online resources or services. The information sent depends on the feature, destination, and your actions. Google and other service providers handle information under their own privacy policies and applicable consent choices.",
    ],
  },
  {
    id: "sharing",
    number: "05",
    title: "Plugins, remote connections & sharing",
    description:
      "Connected tools may send data to services or destinations you choose.",
    paragraphs: [
      "Intellix supports integrations such as plugins and remote development connections. If you use a plugin, remote file service, terminal command, preview, or other connected tool, the code, files, commands, credentials, or other information needed for that action may be processed by the plugin or sent to the service you select.",
      "Third-party plugins and services operate independently and may have their own data practices. Review their permissions and privacy information before use. If you share a file with another app or service, that destination handles it under its own policies.",
    ],
  },
  {
    id: "storage",
    number: "06",
    title: "Storage, retention & security",
    description:
      "Files may be kept on your device or in a location or service you choose.",
    paragraphs: [
      "Intellix uses file access to provide editing and file-management features. The location, access scope, and retention of project files depend on your choices, Android's file controls, and any connected service or plugin you use.",
      "You can manage files in the locations where you save them. The app configuration alone does not establish how long all app data, temporary data, plugin data, or ad-related information is retained. Use appropriate safeguards for sensitive code and credentials.",
    ],
  },
  {
    id: "choices",
    number: "07",
    title: "Your choices & privacy rights",
    description:
      "Choose the files, plugins, and connected services you use.",
    paragraphs: [
      "You choose which files to open, what to share, and whether to use plugins or remote services. You can manage Intellix's available permissions in your device settings and review Google's available ad and privacy controls.",
      "Privacy rights depend on where you live and may include requests to access, correct, or delete personal information. For information handled by an independent plugin, ad provider, or remote service, you may need to contact that provider.",
    ],
  },
  {
    id: "children",
    number: "08",
    title: "Children's privacy",
    description:
      "Contact the developer if you have a question about a child's use of the app.",
    paragraphs: [
      "The information available for this policy does not specify whether Intellix is directed to children. If you believe a child has provided personal information in a way that raises a privacy concern, contact the developer using the details below.",
    ],
  },
  {
    id: "contact",
    number: "09",
    title: "Questions about privacy?",
    description: "Contact the developer of Intellix.",
    paragraphs: [
      "Intellix is published by Nitya App Studio. This policy is authored by Bhim Kumar Yadav. For privacy questions or requests, contact the developer using the details below.",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.5 10h10m-4-4 4 4-4 4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function IntellixMark() {
  return (
    <span className="brand-mark">
      <Image
        src={assetPath("/intellix_app_icon.png")}
        alt=""
        aria-hidden="true"
        className="brand-image"
        width={1254}
        height={1254}
      />
    </span>
  );
}

export default function IntellixPrivacyPolicy() {
  return (
    <main className="site-shell resumora-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="Intellix privacy policy">
          <IntellixMark />
          <span className="brand-name">Intellix</span>
        </a>
        <p className="sidebar-label">CURRENT POLICY</p>
        <div className="sidebar-current">
          <span className="sidebar-current-icon"><IntellixMark /></span>
          <span>Code editor &amp; terminal</span>
          <span className="current-indicator" />
        </div>
        <p className="sidebar-label contents-label">ON THIS PAGE</p>
        <nav className="section-nav" aria-label="Policy sections">
          {policySections.map((section) => (
            <a className="section-link" href={`#${section.id}`} key={section.id}>
              <span>{section.number}</span>
              {section.title}
            </a>
          ))}
          <a className="section-link" href="#about">
            <span>10</span>
            About Intellix
          </a>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span className="help-spark" aria-hidden="true">✳</span>
            <p>Your code. Your choice.</p>
            <a href="#contact">We’re here to help <ArrowIcon /></a>
          </div>
          <span className="sidebar-version">LAST UPDATED · NOV 29, 2026</span>
        </div>
      </aside>

      <div className="main-panel" id="top">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Intellix</span>
            <span className="breadcrumb-slash">/</span>
            <strong>Privacy policy</strong>
          </div>
          <a className="topbar-link" href="#contact">
            Questions? <span>Get in touch</span><ArrowIcon />
          </a>
        </header>

        <div className="page-content">
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" /> CODE ON THE GO. YOUR WAY.
              </div>
              <h1>Code editor &amp; terminal<br /><span>Build from anywhere.</span></h1>
              <p className="hero-description">
                A clear guide to Intellix files, Android permissions, connected
                tools, and advertising.
              </p>
              <div className="hero-meta">
                <span className="updated-icon">↻</span>
                <span>Last updated <strong>November 29, 2026</strong></span>
                <span className="meta-divider" />
                <span className="reading-time">5 min read</span>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="orbit-center"><IntellixMark /></div>
              <span className="orbit-spark spark-one">✳</span>
              <span className="orbit-spark spark-two">✳</span>
              <span className="orbit-label">CODE ANYWHERE<br />YOUR CHOICE</span>
            </div>
          </section>

          <div className="policy-layout">
            <div className="policy-main">
              <div className="policy-toolbar">
                <div>
                  <h2>Intellix privacy policy</h2>
                  <p>Code, files, connected tools, and advertising.</p>
                </div>
              </div>
              <div className="sections-list">
                {policySections.map((section) => (
                  <article className="policy-section" id={section.id} key={section.id}>
                    <div className="section-heading">
                      <span className="section-number">{section.number}</span>
                      <div>
                        <h3>{section.title}</h3>
                        <p>{section.description}</p>
                      </div>
                    </div>
                    <div className="section-body">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {section.bullets && (
                        <ul>
                          {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                        </ul>
                      )}
                      {section.id === "contact" && (
                        <ul className="policy-links contact-links">
                          <li>
                            <a href="mailto:bheemyadavbheemyadav98@gmail.com">
                              bheemyadavbheemyadav98@gmail.com <ArrowIcon />
                            </a>
                          </li>
                          <li>
                            <a href="tel:0541581867">0541581867 <ArrowIcon /></a>
                          </li>
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="policy-aside" aria-label="Privacy overview">
              <div className="summary-card">
                <div className="summary-header">
                  <span className="summary-check">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="m5.5 10.2 3 3 6-6.4"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                      />
                    </svg>
                  </span>
                  <div><span>THE QUICK READ</span><h2>Intellix, at a glance</h2></div>
                </div>
                <div className="summary-item">
                  <span className="summary-icon icon-collect">▣</span>
                  <p><strong>Code editor</strong> for working with files and projects.</p>
                </div>
                <div className="summary-item">
                  <span className="summary-icon icon-sell">↗</span>
                  <p><strong>Plugins &amp; connections</strong> can involve third parties.</p>
                </div>
                <div className="summary-item">
                  <span className="summary-icon icon-control">⌁</span>
                  <p><strong>Internet access</strong> supports connected features and ads.</p>
                </div>
              </div>
              <div className="aside-note">
                <span className="note-icon">✳</span>
                <div>
                  <h3>Your code, your call.</h3>
                  <p>Choose the files, plugins, and services you use or connect to.</p>
                  <a href="#permissions">See permission details <ArrowIcon /></a>
                </div>
              </div>
              <div className="secure-note"><span className="secure-dot" /> Your code. Clear choices.</div>
            </aside>
          </div>

          <section className="about-section" id="about" aria-labelledby="about-title">
            <div className="about-intro">
              <div className="about-brand">
                <IntellixMark />
                <span className="about-eyebrow">ABOUT THE APP</span>
              </div>
              <h2 id="about-title">Meet <span>Intellix.</span></h2>
              <p>
                Intellix is a mobile code editor with a terminal, file management,
                previews, plugins, and remote connection features. File and
                network access support editing tools, connections you choose,
                and advertising.
              </p>
              <div className="about-package">
                <span>APP</span>
                <code>Code editor · terminal &amp; previews</code>
              </div>
              <div className="about-package">
                <span>AUTHOR</span>
                <code>Bhim Kumar Yadav</code>
              </div>
              <div className="about-package">
                <span>ORGANIZATION</span>
                <code>Nitya App Studio</code>
              </div>
            </div>
            <div className="about-contact">
              <span className="about-eyebrow">PRIVACY &amp; CODE</span>
              <h3>Questions about your data?</h3>
              <p>Contact the developer for privacy questions or requests.</p>
              <a
                className="about-contact-link smart-player-contact-link"
                href="mailto:bheemyadavbheemyadav98@gmail.com"
              >
                <span className="about-contact-icon" aria-hidden="true">@</span>
                <span><small>EMAIL</small>bheemyadavbheemyadav98@gmail.com</span>
                <ArrowIcon />
              </a>
              <a
                className="about-contact-link smart-player-contact-link"
                href="tel:0541581867"
              >
                <span className="about-contact-icon phone-icon" aria-hidden="true">↗</span>
                <span><small>PHONE</small>0541581867</span>
                <ArrowIcon />
              </a>
            </div>
            <footer className="about-footer">
              <span>Intellix · Nitya App Studio</span>
              <span>Your code, your choice.</span>
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
}
