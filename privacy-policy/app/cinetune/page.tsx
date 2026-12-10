"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type PolicySection = {
  id: string;
  number: string;
  title: string;
  description: string;
  paragraphs: string[];
  bullets?: string[];
};

const appIcon = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cinetune_app_icon.png`;

const policySections: PolicySection[] = [
  {
    id: "overview",
    number: "01",
    title: "The short version",
    description: "What CineTune's gallery, search, and player features may access.",
    paragraphs: [
      "CineTune brings together an advanced gallery, OCR, image search, face grouping, map-based image search, and video and music players. To provide these features, the app may process photos, videos, audio, extracted text, face-related image information, and media details that you choose to view or play.",
      "The exact storage, network, location, and third-party service behavior depends on the app version and the feature you use. Details not confirmed here are not presented as guarantees: check the app's permission prompts and feature notices, and verify this policy against the released app before relying on it.",
    ],
  },
  {
    id: "gallery",
    number: "02",
    title: "Gallery & media access",
    description: "Browse the photos, videos, and audio you choose to access.",
    paragraphs: [
      "When you browse or play media, CineTune accesses the items made available to it by your device or that you select. The app may process file content and information such as names, formats, dates, thumbnails, and other metadata to show your gallery and provide playback.",
      "Android may provide access through media permissions or a system picker, depending on your device and app version. You can review or revoke permissions in Android settings; limiting access may affect gallery browsing and playback.",
    ],
  },
  {
    id: "ocr",
    number: "03",
    title: "OCR & image search",
    description: "Find text and search your images using available gallery tools.",
    paragraphs: [
      "OCR (optical character recognition) may analyze text visible in images so you can search or interact with that text. Image search may analyze images or their metadata to help find matching items. This processing can involve sensitive information visible in your photos.",
      "The information provided for this policy does not confirm whether OCR or image search runs entirely on-device or uses a remote service. Before using these features with sensitive images, review any in-app disclosure and the privacy terms of any service the app identifies.",
    ],
  },
  {
    id: "face-grouping",
    number: "04",
    title: "Face grouping",
    description: "Organize images that appear to contain the same person.",
    paragraphs: [
      "Face grouping may analyze faces in images and compare face-related patterns to group photos. This can involve information derived from identifiable images and may be sensitive personal information.",
      "The information available for this policy does not establish whether face analysis happens only on your device, whether derived data is saved, or whether any face-related information is transmitted. Do not treat face grouping as facial recognition for identity verification, and review in-app disclosures for the actual implementation.",
    ],
  },
  {
    id: "map-search",
    number: "05",
    title: "Map & location-based image search",
    description: "Find images using location details associated with media.",
    paragraphs: [
      "Map-based image search may use location information embedded in image metadata, such as GPS coordinates, to show where photos were taken or find nearby images. Location details can reveal sensitive places and routines.",
      "The precise location source, map provider, and information sent to that provider have not been confirmed for this policy. If a map service is used, it may receive network and location-related request information under its own privacy terms. You can remove location metadata from images or restrict location access using your device controls.",
    ],
  },
  {
    id: "players",
    number: "06",
    title: "Video & music players",
    description: "Playback uses the media and controls you choose in the app.",
    paragraphs: [
      "The video and music players process selected media and playback information—such as the current item, playback position, and player settings—to provide playback features. Media details may appear in the app while you browse or play files.",
      "Whether playback history or settings are retained, backed up, or synchronized depends on the app's implementation and your device settings. Sharing or opening media through another app or service is governed by that recipient's privacy practices.",
    ],
  },
  {
    id: "permissions",
    number: "07",
    title: "Permissions & device controls",
    description: "Manage what CineTune can access in your Android settings.",
    paragraphs: [
      "Depending on the features you use and your Android version, CineTune may request access to photos, videos, audio, or location-related information. Android may also provide selected media through a system picker without granting broad access. Only grant permissions you are comfortable with.",
      "Review Android Settings → Apps → CineTune → Permissions to see or change access. The exact permission names and behavior can vary by Android version and app release.",
    ],
    bullets: [
      "Photos and videos — enable gallery browsing, image search, OCR, face grouping, and video playback for media you make available.",
      "Audio — enable browsing or playing music files you make available.",
      "Location or media location details — may support map-based image search; the feature's actual location source should be confirmed in the app.",
    ],
  },
  {
    id: "network",
    number: "08",
    title: "Internet, sharing & third parties",
    description: "Connected features may involve services outside CineTune.",
    paragraphs: [
      "The available app details do not specify which CineTune features connect to the internet, or whether advertising, analytics, crash reporting, or remote processing providers are integrated. If the app connects to a service, that service may receive technical request information such as your IP address and information needed to provide the feature.",
      "This policy does not claim that media stays on-device or that no data is shared. Check in-app notices and linked provider policies for any network feature before sharing sensitive media or using remote search, OCR, mapping, or other connected functionality.",
    ],
  },
  {
    id: "storage-choices",
    number: "09",
    title: "Storage, retention & your choices",
    description: "Manage media access and app data on your device.",
    paragraphs: [
      "The app's retention, backup, synchronization, and deletion behavior has not been confirmed in the information supplied for this policy. You can manage permissions and app storage through Android settings. Uninstalling may remove data stored only by the app, subject to your device and backup settings.",
      "You choose which media to open and can restrict permissions or network access using device controls, although some features may then be unavailable. Privacy rights vary by location; contact the developer with questions or requests.",
    ],
  },
  {
    id: "contact",
    number: "10",
    title: "Questions about privacy?",
    description: "Contact the CineTune developer.",
    paragraphs: [
      "For questions, privacy requests, or to report a concern, contact the developer by email or phone. Please do not send private photos, videos, audio, or sensitive personal information unless it is necessary for your request.",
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

function CineTuneMark() {
  return (
    <span className="brand-mark">
      <Image alt="" className="brand-image" height={32} src={appIcon} width={32} />
    </span>
  );
}

export default function CineTunePolicy() {
  const [query, setQuery] = useState("");
  const [activeSection, setActiveSection] = useState("overview");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }

    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  const visibleSections = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return policySections;

    return policySections.filter((section) =>
      [section.title, section.description, ...section.paragraphs, ...(section.bullets ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  return (
    <main className="site-shell resumora-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="CineTune privacy policy home">
          <CineTuneMark />
          <span className="brand-name">CineTune</span>
        </a>

        <div className="sidebar-label">CINETUNE</div>
        <a className="sidebar-current" href="#top">
          <span className="sidebar-current-icon"><CineTuneMark /></span>
          Privacy policy
          <span className="current-indicator" />
        </a>

        <div className="sidebar-label contents-label">ON THIS PAGE</div>
        <nav className="section-nav" aria-label="Privacy policy sections">
          {policySections.map((section) => (
            <a
              className={activeSection === section.id ? "section-link active" : "section-link"}
              href={`#${section.id}`}
              key={section.id}
              onClick={() => setActiveSection(section.id)}
            >
              <span>{section.number}</span>
              {section.title}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span className="help-spark" aria-hidden="true">✳</span>
            <p>Privacy should feel simple.</p>
            <a href="#contact">We’re here to help <ArrowIcon /></a>
          </div>
          <span className="sidebar-version">LAST UPDATED · NOV 25, 2026</span>
        </div>
      </aside>

      <div className="main-panel" id="top">
        <header className="topbar">
          <div className="breadcrumb">
            <span>CineTune</span><span className="breadcrumb-slash">/</span><strong>Privacy policy</strong>
          </div>
          <a className="topbar-link" href="#contact">Questions? <span>Get in touch</span><ArrowIcon /></a>
        </header>

        <div className="page-content">
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR GALLERY. YOUR CHOICE.</div>
              <h1>Your memories,<br /><span>your way.</span></h1>
              <p className="hero-description">
                A clear guide to CineTune’s gallery tools, OCR and image search,
                face grouping, maps, and media players.
              </p>
              <div className="hero-meta">
                <span className="updated-icon">↻</span>
                <span>Last updated <strong>November 25, 2026</strong></span>
                <span className="meta-divider" />
                <span className="reading-time">6 min read</span>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="orbit-center"><CineTuneMark /></div>
              <span className="orbit-spark spark-one">✳</span>
              <span className="orbit-spark spark-two">✳</span>
              <span className="orbit-label">YOUR MEDIA<br />YOUR CHOICE</span>
            </div>
          </section>

          <div className="policy-layout">
            <div className="policy-main">
              <div className="policy-toolbar">
                <div>
                  <h2>CineTune privacy policy</h2>
                  <p>For gallery search, media tools, and playback features.</p>
                </div>
                <button className="print-button" onClick={() => window.print()} type="button">
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M6 7V3.5h8V7M6 14H4.5A1.5 1.5 0 0 1 3 12.5v-4A1.5 1.5 0 0 1 4.5 7h11A1.5 1.5 0 0 1 17 8.5v4a1.5 1.5 0 0 1-1.5 1.5H14M6 11.5h8v5H6v-5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                    <circle cx="14.5" cy="9.5" r=".75" fill="currentColor" />
                  </svg>
                  Print policy
                </button>
              </div>

              <label className="search-field">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5" />
                  <path d="m13.1 13.1 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
                </svg>
                <input
                  aria-label="Search the privacy policy"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search this policy..."
                  ref={searchRef}
                  type="search"
                  value={query}
                />
                <kbd>⌘ K</kbd>
              </label>
              {query.trim() && (
                <p className="search-status" aria-live="polite">
                  {visibleSections.length
                    ? `${visibleSections.length} ${visibleSections.length === 1 ? "section" : "sections"} found`
                    : "No sections found. Try a different search."}
                  <button onClick={() => setQuery("")} type="button">Clear search</button>
                </p>
              )}

              <div className="sections-list">
                {visibleSections.map((section) => (
                  <article className="policy-section" id={section.id} key={section.id}>
                    <div className="section-heading">
                      <span className="section-number">{section.number}</span>
                      <div>
                        <h3>{section.title}</h3>
                        <p>{section.description}</p>
                      </div>
                    </div>
                    <div className="section-body">
                      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      {section.bullets && (
                        <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                      )}
                      {section.id === "contact" && (
                        <ul className="policy-links contact-links">
                          <li>
                            <a href="mailto:bheemyadavbheemyadav98@gmail.com">
                              Gmail: bheemyadavbheemyadav98@gmail.com <ArrowIcon />
                            </a>
                          </li>
                          <li>
                            <a href="tel:0541581867">
                              Contact details: 0541581867 <ArrowIcon />
                            </a>
                          </li>
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
                {visibleSections.length === 0 && (
                  <div className="empty-search">
                    <span><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5" /><path d="m13.1 13.1 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" /></svg></span>
                    <h3>No matches just yet</h3>
                    <p>Try searching for “OCR”, “location”, “gallery”, or “permissions”.</p>
                  </div>
                )}
              </div>
            </div>

            <aside className="policy-aside" aria-label="Privacy overview">
              <div className="summary-card">
                <div className="summary-header">
                  <span className="summary-check"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5.5 10.2 3 3 6-6.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" /></svg></span>
                  <div><span>THE QUICK READ</span><h2>CineTune, at a glance</h2></div>
                </div>
                <div className="summary-item"><span className="summary-icon icon-collect">▣</span><p><strong>Gallery access</strong> supports browsing, search, and playback of media you make available.</p></div>
                <div className="summary-item"><span className="summary-icon icon-sell">⌕</span><p><strong>OCR & face grouping</strong> can analyze image content and may involve sensitive information.</p></div>
                <div className="summary-item"><span className="summary-icon icon-control">⌁</span><p><strong>Map search</strong> may use location details; manage access and check connected service disclosures.</p></div>
              </div>

              <div className="aside-note">
                <span className="note-icon">✳</span>
                <div>
                  <h3>A note about this policy</h3>
                  <p>On-device processing, network providers, and retention details need confirmation against the released app.</p>
                  <a href="#network">See internet details <ArrowIcon /></a>
                </div>
              </div>
              <div className="secure-note"><span className="secure-dot" /> Your media. Your choices.</div>
            </aside>
          </div>

          <section className="about-section" aria-labelledby="about-title">
            <div className="about-intro">
              <div className="about-brand">
                <CineTuneMark />
                <span className="about-eyebrow">A LITTLE ABOUT US</span>
              </div>
              <h2 id="about-title">Meet <span>CineTune.</span></h2>
              <p>
                A media app for exploring your gallery, finding images, and
                enjoying video and music playback.
              </p>
              <div className="about-package">
                <span>APP</span>
                <code>CineTune</code>
              </div>
            </div>
            <div className="about-contact smart-player-contact">
              <span className="about-eyebrow">LET’S TALK</span>
              <h3>Contact the developer</h3>
              <p>For privacy questions, feedback, or requests, get in touch using either option below.</p>
              <a className="about-contact-link smart-player-contact-link" href="mailto:bheemyadavbheemyadav98@gmail.com">
                <span className="about-contact-icon" aria-hidden="true">@</span>
                <span><small>EMAIL</small>bheemyadavbheemyadav98@gmail.com</span>
                <ArrowIcon />
              </a>
              <a className="about-contact-link smart-player-contact-link" href="tel:0541581867">
                <span className="about-contact-icon phone-icon" aria-hidden="true">↗</span>
                <span><small>PHONE</small>0541581867</span>
                <ArrowIcon />
              </a>
            </div>
            <footer className="about-footer">
              <span>© 2026 CineTune</span>
              <span>Your media is personal. Your choices matter.</span>
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
}
