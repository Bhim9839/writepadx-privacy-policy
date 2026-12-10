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
  links?: { label: string; href: string }[];
};

const policySections: PolicySection[] = [
  {
    id: "overview",
    number: "01",
    title: "The short version",
    description: "What Intellizex does and what this policy covers.",
    paragraphs: [
      "Intellizex is a full-featured IDE for Java, Kotlin, and Go on Android. It helps you work with code and project files on your device. This policy explains the Android permissions declared by the app and how your choices to use files or connected features can affect information handling.",
      "Intellizex also displays ads using Google AdMob. This policy describes the ad-related information Google may process as well as the app's Android permissions. The permissions list alone does not establish whether project data is uploaded or how long data is retained.",
    ],
  },
  {
    id: "projects",
    number: "02",
    title: "Code, projects & files",
    description: "The code and project files you choose to work with.",
    paragraphs: [
      "When you create, open, or edit a Java, Kotlin, or Go project, Intellizex processes the code and files needed to provide its IDE features. You choose which files or folders to access, subject to Android's file-access controls and the options available in the app.",
      "Code and project files can contain personal or confidential information, such as credentials. Review what you open, share, or use with an online feature. File locations, access scope, and retention depend on your choices and the app's implementation.",
    ],
  },
  {
    id: "permissions",
    number: "03",
    title: "Android permissions",
    description: "Why Intellizex declares each permission you listed.",
    paragraphs: [
      "The Android app declares the permissions below. Declaring a permission does not necessarily mean Android will show a runtime prompt; availability and prompts vary by Android version and feature. You can review or change runtime permissions in your device settings. Restricting a permission may limit the feature that depends on it.",
    ],
    bullets: [
      "READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE — support access to project files on Android versions and storage locations where these permissions apply. Newer Android versions use updated storage controls, and access may be limited to files or folders you select.",
      "INTERNET — allows network connections for online IDE and terminal features, including loading or downloading resources used for Java, Kotlin, and Go development, as well as for Google AdMob to request and display ads. Network activity depends on the feature you use and the commands you run; see Network & connected features and Advertising & AdMob below.",
      "ACCESS_NETWORK_STATE — allows the app to check whether a network connection is available.",
      "FOREGROUND_SERVICE and FOREGROUND_SERVICE_SPECIAL_USE — allow eligible ongoing work to run as a foreground service when the app uses that feature. Android may show a persistent notification for such work.",
      "POST_NOTIFICATIONS — allows notifications, including notifications associated with ongoing work, on Android versions that require notification permission.",
      "WAKE_LOCK — can keep the device's processor awake while an ongoing task needs it, when that feature is in use.",
      "VIBRATE — allows vibration for feedback where used by the app.",
    ],
  },
  {
    id: "network",
    number: "04",
    title: "Network & connected features",
    description: "Network access is available to features that need it.",
    paragraphs: [
      "Intellizex uses internet access for more than advertising. Online Java, Kotlin, and Go IDE features and the built-in terminal may connect to online services and load or download development resources, such as dependencies, packages, or other tools, when you use them. Commands you run in the terminal may also make network connections.",
      "Depending on the feature, command, and destination, network requests can disclose technical information such as your IP address and may send the request details or data needed for that operation. If you connect to an external service, download a dependency, or run a command that transmits files or other content, the relevant service or destination may process the information it receives under its own privacy practices. Review commands and destinations before sending code, project files, or credentials.",
      "The permissions list does not identify every online service used by the IDE or establish that all code is uploaded. What is sent depends on the feature or command you choose.",
    ],
  },
  {
    id: "advertising",
    number: "05",
    title: "Advertising & AdMob",
    description: "Intellizex displays ads using Google AdMob.",
    paragraphs: [
      "Intellizex uses Google AdMob, which includes Google's Mobile Ads SDK, to request and display advertisements. When an ad is requested or shown, Google and its advertising partners may process information needed to deliver, measure, and protect ads. This may include your IP address, device or advertising identifiers, ad interactions, and diagnostics.",
      "The information processed can depend on your device and ad settings, the SDK configuration, and applicable consent choices. Google handles information collected through its advertising services under its own privacy policies. Intellizex's INTERNET permission enables the network access needed for ad requests; the permission itself does not describe the particular information processed.",
    ],
    links: [
      { label: "Google Privacy Policy", href: "https://policies.google.com/privacy" },
      { label: "Google ad settings", href: "https://myadcenter.google.com/" },
    ],
  },
  {
    id: "storage",
    number: "06",
    title: "Storage, retention & security",
    description: "Project data depends on where and how you work.",
    paragraphs: [
      "Project files may be stored in locations you select or otherwise make available to the app. Android version, storage controls, and app behavior affect which files Intellizex can access. The permissions supplied do not establish the app's backup, deletion, or retention practices.",
      "Use appropriate safeguards for private code and credentials. The app's data handling and retention should be verified against its released implementation and any services you choose to use.",
    ],
  },
  {
    id: "choices",
    number: "07",
    title: "Your choices & privacy rights",
    description: "You control the files and features you choose to use.",
    paragraphs: [
      "You choose which projects and files to open and whether to use features that connect to online resources or services. You can manage Intellizex's available runtime permissions in Android settings. Restricting file or notification access may affect related IDE features.",
      "Privacy rights depend on where you live and may include requests to access, correct, or delete personal information. If information is handled by an independent service you choose to use, you may need to contact that provider directly.",
    ],
  },
  {
    id: "children",
    number: "08",
    title: "Children's privacy",
    description: "Contact the developer with questions about a child's use.",
    paragraphs: [
      "The information available for this policy does not specify whether Intellizex is directed to children. If you believe a child has provided personal information in a way that raises a privacy concern, contact the developer using the details below.",
    ],
  },
  {
    id: "contact",
    number: "09",
    title: "Questions about privacy?",
    description: "Contact the developer of Intellizex.",
    paragraphs: [
      "Intellizex is published by Nitya App Studio. This policy is authored by Bhim Kumar Yadav. For privacy questions or requests, contact the developer using the details below.",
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

function IntellizexMark() {
  return (
    <span className="brand-mark">
      <Image
        src={assetPath("/intellizex_app_icon.png")}
        alt=""
        aria-hidden="true"
        className="brand-image"
        width={1254}
        height={1254}
      />
    </span>
  );
}

export default function IntellizexPrivacyPolicy() {
  return (
    <main className="site-shell resumora-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="Intellizex privacy policy">
          <IntellizexMark />
          <span className="brand-name">Intellizex</span>
        </a>
        <p className="sidebar-label">CURRENT POLICY</p>
        <div className="sidebar-current">
          <span className="sidebar-current-icon"><IntellizexMark /></span>
          <span>Java, Kotlin &amp; Go IDE</span>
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
            About Intellizex
          </a>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span className="help-spark" aria-hidden="true">✳</span>
            <p>Your code. Your choice.</p>
            <a href="#contact">We’re here to help <ArrowIcon /></a>
          </div>
          <span className="sidebar-version">LAST UPDATED · DEC 10, 2026</span>
        </div>
      </aside>

      <div className="main-panel" id="top">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Intellizex</span>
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
                <span className="eyebrow-dot" /> BUILD JAVA &amp; KOTLIN ON ANDROID
              </div>
              <h1>Java, Kotlin &amp; Go IDE<br /><span>Build from anywhere.</span></h1>
              <p className="hero-description">
                A clear guide to Intellizex, your project files, Android
                permissions, and Google AdMob ads.
              </p>
              <div className="hero-meta">
                <span className="updated-icon">↻</span>
                <span>Last updated <strong>December 10, 2026</strong></span>
                <span className="meta-divider" />
                <span className="reading-time">5 min read</span>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="orbit-center"><IntellizexMark /></div>
              <span className="orbit-spark spark-one">✳</span>
              <span className="orbit-spark spark-two">✳</span>
              <span className="orbit-label">CODE ANYWHERE<br />YOUR CHOICE</span>
            </div>
          </section>

          <div className="policy-layout">
            <div className="policy-main">
              <div className="policy-toolbar">
                <div>
                  <h2>Intellizex privacy policy</h2>
                  <p>Java, Kotlin, Go, project files, permissions, and AdMob ads.</p>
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
                      {section.links && (
                        <ul className="policy-links">
                          {section.links.map((link) => (
                            <li key={link.href}>
                              <a href={link.href} rel="noreferrer" target="_blank">
                                {link.label} <ArrowIcon />
                              </a>
                            </li>
                          ))}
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
                  <div><span>THE QUICK READ</span><h2>Intellizex, at a glance</h2></div>
                </div>
                <div className="summary-item">
                  <span className="summary-icon icon-collect">▣</span>
                  <p><strong>Java, Kotlin &amp; Go IDE</strong> for code and project files.</p>
                </div>
                <div className="summary-item">
                  <span className="summary-icon icon-sell">↗</span>
                  <p><strong>Online IDE &amp; terminal</strong> features can load development resources and connect to services.</p>
                </div>
                <div className="summary-item">
                  <span className="summary-icon icon-control">⌁</span>
                  <p><strong>Google AdMob</strong> uses network access to request and display ads.</p>
                </div>
              </div>
              <div className="aside-note">
                <span className="note-icon">✳</span>
                <div>
                  <h3>Your code, your call.</h3>
                  <p>Choose the files and online features you use.</p>
                  <a href="#permissions">See permission details <ArrowIcon /></a>
                </div>
              </div>
              <div className="secure-note"><span className="secure-dot" /> Your code. Clear choices.</div>
            </aside>
          </div>

          <section className="about-section" id="about" aria-labelledby="about-title">
            <div className="about-intro">
              <div className="about-brand">
                <IntellizexMark />
                <span className="about-eyebrow">ABOUT THE APP</span>
              </div>
              <h2 id="about-title">Meet <span>Intellizex.</span></h2>
              <p>
                Intellizex is a full-featured Java, Kotlin, and Go IDE for
                Android.
                Its online IDE and terminal features can load development
                resources and connect to services. It also uses Google AdMob
                to display ads.
              </p>
              <div className="about-package">
                <span>APP</span>
                <code>Java, Kotlin &amp; Go IDE for Android</code>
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
              <span>Intellizex · Nitya App Studio</span>
              <span>Your code, your choice.</span>
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
}
