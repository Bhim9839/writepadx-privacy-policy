"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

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
    description: "Open and view CAD drawings and 3D models on your device.",
    paragraphs: [
      "DWG CadView is a file viewer for formats including DWG, DXF, and STL, as well as other supported formats. It processes files you choose so it can display their drawings or 3D models.",
      "This policy is based on the app description and Android permissions supplied for DWG CadView. Those details do not identify a cloud service, advertising SDK, account system, or other third-party integration. If the released app includes any such feature, its data practices should be added to this policy.",
    ],
  },
  {
    id: "files",
    number: "02",
    title: "Your drawings & models",
    description: "The app needs access to a file to read and display it.",
    paragraphs: [
      "When you browse for, open, or view a supported file, DWG CadView processes the file contents and related information needed to render the drawing or model. File names and locations may also be used to help you browse and identify files.",
      "The permissions provided do not establish whether the app keeps files or temporary previews, or whether any file data is sent outside your device. Do not treat this policy as confirmation of local-only processing until the released app's implementation and network behavior have been verified.",
    ],
  },
  {
    id: "permissions",
    number: "03",
    title: "Android permissions",
    description: "Storage permissions support file browsing and opening; you control special access.",
    paragraphs: [
      "The supplied Android manifest declares the permissions below. Their availability and effect depend on Android version, device settings, and whether you grant the requested access. You can review or revoke access in Android settings; restricting it may prevent some file browsing or viewing features from working.",
    ],
    bullets: [
      "READ_EXTERNAL_STORAGE (up to Android 12 / API 32) — provides legacy read access to shared storage on supported Android versions. It does not apply on newer Android versions.",
      "WRITE_EXTERNAL_STORAGE (up to Android 10 / API 29) — provides legacy write access where Android supports it. Newer Android versions use updated storage controls.",
      "MANAGE_EXTERNAL_STORAGE — requests Android's special all-files access on supported Android versions. If you grant it, the app may be able to access a broad range of shared-storage files for its file-browsing and viewing features, rather than only files individually selected in a picker. You can manage this special access in system settings.",
      "REQUEST_IGNORE_BATTERY_OPTIMIZATIONS — allows the app to ask Android to exempt it from battery optimization. The exemption is not automatic: Android presents a system flow and you decide whether to allow it. If granted, the app may be less restricted while running but can use more battery. The supplied permission list does not specify exactly which app task uses this exemption.",
    ],
  },
  {
    id: "processing",
    number: "04",
    title: "File processing & 3D viewing",
    description: "Rendering requires reading file data and preparing a view.",
    paragraphs: [
      "To show a DWG, DXF, STL, or another supported file, the app must read and interpret the file data. Rendering may involve temporary in-memory or on-device processing. The permission declarations alone do not describe the app's cache, temporary-file, or background-processing behavior.",
      "The battery optimization permission can let the app request an exception from Android's battery controls. The exact feature supported by that request should be confirmed against the released app; granting the request does not itself mean a file is uploaded or shared.",
    ],
  },
  {
    id: "sharing",
    number: "05",
    title: "Network access & sharing",
    description: "No network or third-party service is identified by the permissions provided.",
    paragraphs: [
      "The permission list supplied for this policy does not include Android's INTERNET permission and does not identify a cloud, advertising, analytics, or file-conversion provider. A permission list alone cannot confirm every data flow in an app, including behavior from libraries or integrations; verify the released build before relying on this statement.",
      "If you choose to share or export a file through Android or another app, the selected destination may receive the file and handle it under its own privacy policy. Review the destination before sharing.",
    ],
  },
  {
    id: "storage",
    number: "06",
    title: "Storage, retention & security",
    description: "File locations and retention depend on your choices and the app's implementation.",
    paragraphs: [
      "Files remain in the locations where you or another app saved them unless you move, share, or delete them. DWG CadView's own retention of recent-file lists, thumbnails, temporary data, or caches has not been specified in the information provided.",
      "Use Android settings and your file manager to manage app access and files. The policy details provided do not establish the app's backup, encryption, or deletion behavior; verify those practices in the released app before publication.",
    ],
  },
  {
    id: "choices",
    number: "07",
    title: "Your choices & privacy rights",
    description: "Choose file access and battery settings on your device.",
    paragraphs: [
      "You choose which files to open and whether to grant the app's requested permissions or battery-optimization exemption. You can change these choices later in Android settings. Restricting broad storage access may limit browsing or opening files.",
      "Privacy rights depend on where you live and may include rights to access, correct, or delete personal information. Contact the developer using the details below with questions or requests. If a third-party service is used in the released app, you may also need to contact that provider.",
    ],
  },
  {
    id: "children",
    number: "08",
    title: "Children's privacy",
    description: "The information provided does not specify whether the app is directed to children.",
    paragraphs: [
      "The app description and permission list do not state whether DWG CadView is intended for children. If you have a privacy concern about a child's use of the app, contact the developer using the details below.",
    ],
  },
  {
    id: "contact",
    number: "09",
    title: "Questions about privacy?",
    description: "Contact the DWG CadView developer.",
    paragraphs: [
      "DWG CadView is published by Nitya App Studio. This policy is authored by Bhim Kumar Yadav. For privacy questions or requests, contact the developer using the details below.",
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

function CadViewMark() {
  return (
    <span className="brand-mark">
      <Image
        src={assetPath("/dwg_cadview_app_icon.png")}
        alt=""
        aria-hidden="true"
        className="brand-image cadview-brand-image"
        width={1254}
        height={1254}
      />
    </span>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5" />
      <path d="m13.1 13.1 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

export default function DwgCadViewPrivacyPolicy() {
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
    <main className="site-shell dwg-cadview-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="DWG CadView privacy policy home">
          <CadViewMark />
          <span className="brand-name">DWG CadView</span>
        </a>

        <div className="sidebar-label">DWG CADVIEW</div>
        <a className="sidebar-current" href="#top">
          <span className="sidebar-current-icon"><CadViewMark /></span>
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
          <a className="section-link" href="#about" onClick={() => setActiveSection("about")}>
            <span>10</span>
            About DWG CadView
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span className="help-spark" aria-hidden="true">✳</span>
            <p>Your files. Your choice.</p>
            <a href="#contact">We’re here to help <ArrowIcon /></a>
          </div>
          <span className="sidebar-version">LAST UPDATED · DEC 14, 2026</span>
        </div>
      </aside>

      <div className="main-panel" id="top">
        <header className="topbar">
          <div className="breadcrumb">
            <span>DWG CadView</span>
            <span className="breadcrumb-slash">/</span>
            <strong>Privacy policy</strong>
          </div>
          <a className="topbar-link" href="#contact">Questions? <span>Get in touch</span><ArrowIcon /></a>
        </header>

        <div className="page-content">
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR DRAWINGS. YOUR CHOICE.</div>
              <h1>See your designs<br /><span>with confidence.</span></h1>
              <p className="hero-description">
                A clear guide to DWG CadView files, Android storage permissions,
                3D viewing, and battery settings.
              </p>
              <div className="hero-meta">
                <span className="updated-icon">↻</span>
                <span>Last updated <strong>December 14, 2026</strong></span>
                <span className="meta-divider" />
                <span className="reading-time">5 min read</span>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="orbit-center"><CadViewMark /></div>
              <span className="orbit-spark spark-one">✳</span>
              <span className="orbit-spark spark-two">✳</span>
              <span className="orbit-label">YOUR DESIGNS<br />YOUR CHOICE</span>
            </div>
          </section>

          <div className="policy-layout">
            <div className="policy-main">
              <div className="policy-toolbar">
                <div>
                  <h2>DWG CadView privacy policy</h2>
                  <p>How the app handles CAD files and requested device access.</p>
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
                <SearchIcon />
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
                            <a href="tel:0541581867">
                              0541581867 <ArrowIcon />
                            </a>
                          </li>
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
                {visibleSections.length === 0 && (
                  <div className="empty-search">
                    <span><SearchIcon /></span>
                    <h3>No matches just yet</h3>
                    <p>Try searching for “DWG”, “storage”, “battery”, or “permissions”.</p>
                  </div>
                )}
              </div>
            </div>

            <aside className="policy-aside" aria-label="Privacy overview">
              <div className="summary-card">
                <div className="summary-header">
                  <span className="summary-check"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5.5 10.2 3 3 6-6.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" /></svg></span>
                  <div><span>THE QUICK READ</span><h2>DWG CadView, at a glance</h2></div>
                </div>
                <div className="summary-item"><span className="summary-icon icon-collect">▣</span><p><strong>CAD &amp; 3D files</strong> are read to display your designs.</p></div>
                <div className="summary-item"><span className="summary-icon icon-sell">↗</span><p><strong>All-files access</strong> is a special Android permission you control.</p></div>
                <div className="summary-item"><span className="summary-icon icon-control">⌁</span><p><strong>Battery exemption</strong> requires your approval in Android.</p></div>
              </div>

              <div className="aside-note">
                <span className="note-icon">✳</span>
                <div>
                  <h3>Access with a purpose.</h3>
                  <p>Review the storage access and battery settings you grant to the app.</p>
                  <a href="#permissions">See permission details <ArrowIcon /></a>
                </div>
              </div>
              <div className="secure-note"><span className="secure-dot" /> Your files. Clear choices.</div>
            </aside>
          </div>

          <section className="about-section" id="about" aria-labelledby="about-title">
            <div className="about-intro">
              <div className="about-brand">
                <CadViewMark />
                <span className="about-eyebrow">ABOUT THE APP</span>
              </div>
              <h2 id="about-title">Meet <span>Dwg CadView.</span></h2>
              <p>
                DWG CadView is a professional viewer for DWG, DXF, STL, and
                other supported file formats, including 3D models. Storage
                access supports finding and opening files on your device.
              </p>
              <div className="about-package">
                <span>APP</span>
                <code>CAD &amp; 3D file viewer</code>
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
              <span className="about-eyebrow">PRIVACY &amp; YOUR FILES</span>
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
              <span>DWG CadView · Nitya App Studio</span>
              <span>Your designs, your choice.</span>
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
}
