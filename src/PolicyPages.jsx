
    <p>
      <strong>Public availability:</strong> Planned, subject to
      OpenAI review and approval. The initial public release uses
      bundled instructions and regulatory knowledge resources.
    </p>

    <p>
      <strong>Version:</strong> 0.1.2
      (existing plugin version; the public release version will be
      confirmed at submission).
    </p>

    <p>
      <strong>Languages:</strong> English, Finnish and Swedish
      (support email is available in English and Finnish
      as indicated above).
    </p>

    <p>
      <strong>Approved regulatory-update integration:</strong>{" "}
      Not currently connected to the ChatGPT Plugin.
      Integration through n8n and a Model Context Protocol (MCP)
      service is planned for future development.
      Do not rely on the current Plugin for live regulatory updates.
    </p>

    <h2>Privacy enquiries</h2>

    <p>
      Tampere University Foundation sr (Tampere University)
      is the data controller for TESSA support emails and
      website visitor data collected on its behalf.
    </p>

    <p>
      For questions concerning personal data processing or
      the exercise of applicable data protection rights
      under Tampere University's responsibility, please
      contact the University's Data Protection Officer at{" "}
      <a href="mailto:dpo@tuni.fi">dpo@tuni.fi</a>.
    </p>

    <p>
      For questions concerning the use, functionality or
      development of TESSA, please contact the TESSA
      support team listed above.
    </p>

    <p>
      For privacy matters concerning the ChatGPT platform,
      please consult{" "}
      <a
        href="https://openai.com/policies/privacy-policy/"
        target="_blank"
        rel="noreferrer"
      >
        OpenAI's Privacy Policy
      </a>.
    </p>

    <p>
      Further information is available in{" "}
      <a href="/#/privacy">TESSA's Privacy Policy</a>.
    </p>

    <h2>Important notice</h2>

    <p>
      TESSA is an AI-powered educational artifact.
      It provides information, not legal advice or an
      official EU AI Act compliance decision.
    </p>
  </>;
}

const content = {
  privacy: { title: "Privacy Policy", Component: Privacy },
  terms: { title: "Terms of Service", Component: Terms },
  support: { title: "Support & Contact", Component: Support },
};

export function getPolicyRoute() {
  const route = window.location.hash
    .replace(/^#\/?/, "")
    .replace(/\/$/, "");

  return Object.hasOwn(content, route) ? route : null;
}

export default function PolicyPage({ page }) {
  const { title, Component } = content[page] || content.support;

  return <div className="tessa-policy-page">

    <header className="tessa-policy-header">
      <a
        className="tessa-policy-brand"
        href="/#top"
        aria-label="Return to TESSA home"
      >
        TESSA
      </a>
      <a href="/#top">Back to website</a>
    </header>

    <main className="tessa-policy-main">

      <p className="tessa-policy-eyebrow">
        GPT-Lab · Tampere University
      </p>

      <h1>{title}</h1>

      <p className="tessa-policy-meta">
        Revised draft — 8 December 2026
      </p>

      <div className="tessa-policy-warning">
        <strong>
          Draft for institutional review — not a final legal notice.
        </strong>{" "}
        Publisher and institutional privacy contact information
        have been updated following consultation with Tampere
        University's Data Protection Officer. Remaining technical
        and legal arrangements are under review.
      </div>

      <div className="tessa-policy-content">
        <Component />
      </div>

    </main>

    <footer className="tessa-policy-footer">
      <a href="/#/privacy">Privacy Policy</a>
      <a href="/#/terms">Terms of Service</a>
      <a href="/#/support">Support &amp; Contact</a>
      <a href="/#top">TESSA home</a>
    </footer>

  </div>;
}
