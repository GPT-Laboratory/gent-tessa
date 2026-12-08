import "./policy-pages.css";

const people = [
  { name: "Chalisa Veesommai Sillberg", email: "chalisa.sillberg@tuni.fi", languages: "English" },
  { name: "Kai-Kristian Kemell", email: "kai-kristian.kemell@tuni.fi", languages: "English, Finnish" },
];

function Contacts() {
  return (
    <div className="tessa-policy-contacts">
      {people.map(({ name, email, languages }) => (
        <div key={email}>
          <strong>{name}</strong>
          <a href={`mailto:${email}`}>{email}</a>
          <span>{languages}</span>
        </div>
      ))}
    </div>
  );
}

function Privacy() {
  return <>
    <p>
      TESSA is an AI-powered educational artifact for understanding
      the EU Artificial Intelligence Act (Regulation (EU) 2024/1689),
      developed at GPT-Lab, Tampere University, Finland, within the EU co-funded GENT project.
    </p>

    <p>
      The publisher of TESSA is Tampere University Foundation sr
  (Tampere University), and the developer is GPT-Lab.
    </p>

    <h2>1. Scope of this notice</h2>

    <p>
      This Privacy Policy covers the use of TESSA through ChatGPT,
      the TESSA public website, and support enquiries received
      by the TESSA team.
    </p>

    <p>
      Other versions, including Microsoft Copilot and locally
      installed software, may have different data-processing
      arrangements and require separate or supplementary
      privacy notices.
    </p>

    <h2>2. Information and processing</h2>

    <h3>2.1. TESSA through ChatGPT</h3>

<p>
  Users interact with TESSA through their own ChatGPT accounts.
  TESSA uses bundled instructions and regulatory knowledge
  resources and does not require users to provide personal
  data for its educational functionality.
</p>

<p>
  The initial public release of the TESSA ChatGPT Plugin
  does not transmit user identifiers or conversation
  content to GPT-Lab or external services through its
  own integrations. No external API, n8n workflow or
  Model Context Protocol (MCP) integration is enabled
  in this release.
</p>

<p>
  Future releases are planned to include n8n and MCP
  integrations to support access to human-reviewed
  and approved regulatory updates. Before these
  integrations are enabled, the associated data
  processing arrangements will be assessed and this
  Privacy Policy will be updated as necessary.
</p>

<p>
  User inputs and generated responses are processed through
  the ChatGPT platform. To the development team's current
  knowledge, GPT-Lab does not have access to individual user
  conversations and does not maintain a separate database
  of user conversations.
</p>

<p>
  Users are advised not to provide unnecessary personal,
  sensitive or confidential information.
</p>

<p>
  For information about personal data processing through
  ChatGPT, please consult{" "}
  <a href="https://openai.com/policies/privacy-policy/">
    OpenAI's Privacy Policy
  </a>{" "}
  and the terms relevant to your account.
</p>


    

    <h3>2.2. Support enquiries</h3>

<p>
  When users voluntarily contact the TESSA support team
  by email, their names, email addresses, message content
  and other voluntarily provided information are processed
  through Tampere University's email systems for the
  purpose of responding to enquiries.
</p>

<p>
  Tampere University Foundation sr is the data controller
  for this processing.
</p>

<p>
  The designated TESSA support contacts responsible for
  handling support correspondence are Chalisa Veesommai
  Sillberg and Kai-Kristian Kemell. Access is subject to
  Tampere University's applicable access control and
  information security procedures.
</p>

    <h3>2.3. Public website</h3>

<p>
  The TESSA public website provides information about
  TESSA and links to its available versions.
  The website is hosted using GitHub Pages.
</p>

<p>
  The TESSA website does not use its own cookies,
  analytics, advertising tools or visitor-tracking
  technologies.
</p>

<p>
  GitHub Pages records and stores visitors' IP addresses
  for security purposes. GitHub may also process technical
  information in accordance with its privacy practices.
</p>

<p>
  Further information about GitHub's processing of
  personal data is available in the{" "}
  <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
    GitHub Privacy Statement
  </a>.
</p>

<p>
  Tampere University Foundation sr is the data controller
  for website visitor data collected on its behalf.
</p>

    <h2>3. Purpose and legal basis of processing</h2>

    <p>
      TESSA supports the dissemination of research results
      and provides educational guidance on AI system roles,
      AI Act risk classification, practical obligations
      and governance considerations.
    </p>

    <p>
      TESSA is not intended to collect personal information
      for marketing or individual profiling.
    </p>

    <p>
      Answering support enquiries forms part of Tampere
      University's public task of sharing research results.
    </p>

    <p>
      The legal basis for processing personal data in support
      enquiries is the performance of a task carried out
      in the public interest under Article 6(1)(e) of the
      General Data Protection Regulation (GDPR).
    </p>

    <h2>4. External services and integrations</h2>

    <p>
      The ChatGPT version of TESSA relies on the ChatGPT
      platform.
    </p>

    <p>
      TESSA's separate regulatory-update workflow collects regulatory
      information for human review and approval. The initial public
      release of the ChatGPT Plugin does not connect to this workflow
      through n8n, a Model Context Protocol (MCP) service or another
      dedicated external update interface. It does not automatically
      retrieve live human-approved regulatory updates from this workflow.
    </p>

    <p>
      Integration is planned as future development. The intended design
      retrieves approved regulatory information without transmitting user
      identifiers, personal data or conversation content to the TESSA
      team's update service. Actual data-processing, security and logging
      arrangements will be assessed and verified before activation.
    </p>

    <p>
      For ChatGPT's own processing, see{" "}
      <a
        href="https://openai.com/policies/privacy-policy/"
        target="_blank"
        rel="noreferrer"
      >
        OpenAI's Privacy Policy
      </a>{" "}
      and the terms relevant to your account.
    </p>

    <h2>5. Retention, security and data protection rights</h2>

    <p>
      TESSA does not currently maintain an independent
      conversation-history database. Personal data processed
      through ChatGPT are subject to the applicable platform
      policies and account settings.
    </p>

    <p>
  Support correspondence is processed through Tampere
  University's email systems and retained for as long
  as necessary to respond to enquiries, provide follow-up
  support and resolve related issues. Retention and
  deletion are governed by Tampere University's
  applicable records-management and data protection
  requirements.
</p>

    <p>
      Website hosting may involve the processing of
      technical visitor data. The applicable retention
      and security arrangements are currently being verified.
    </p>

    <p>
      Individuals have applicable rights under the GDPR,
      including the right of access, rectification, erasure,
      restriction of processing and objection, subject to
      the applicable legal conditions.
    </p>

    <p>
      For personal data processed under Tampere University's
      responsibility, individuals may contact the University's
      Data Protection Officer at{" "}
      <a href="mailto:dpo@tuni.fi">dpo@tuni.fi</a>.
    </p>

    <p>
      Individuals also have the right to lodge a complaint
      with the competent data protection supervisory authority.
    </p>

    <p>
      Requests concerning personal data processed by the
      ChatGPT platform should be directed through OpenAI's
      applicable privacy channels.
    </p>

    <h2>6. Contacts and responsibility</h2>

    <p>
      <strong>Publisher:</strong> Tampere University
      Foundation sr (Tampere University), Finland.
    </p>

    <p>
      <strong>Developer:</strong> GPT-Lab, Tampere University.
    </p>

    <p>
      <strong>Data controller:</strong> Tampere University
      Foundation sr is the data controller for TESSA support
      emails and website visitor data collected on its behalf.
    </p>

    <p>
      <strong>Data Protection Officer:</strong>{" "}
      <a href="mailto:dpo@tuni.fi">dpo@tuni.fi</a>
    </p>

    <p>
      <strong>TESSA support contacts:</strong>
    </p>

    <p>
      For questions concerning the functionality, use or
      development of TESSA, please contact the TESSA team below.
    </p>

    <Contacts />

    <h2>7. Changes</h2>

    <p>
      This notice will be reviewed when TESSA's integrations,
      hosting or other processing arrangements change. Any future
      integration that changes personal data processing will be assessed
      before activation, and this notice will be updated where necessary.
    </p>
  </>;
}


function Terms() {
  return <>
    <p>
      TESSA is an AI-powered educational artifact for understanding
      the EU Artificial Intelligence Act (Regulation (EU) 2024/1689),
      developed by Chalisa Veesommai Sillberg at GPT-Lab,
      Tampere University, Finland, within the EU co-funded GENT project.
    </p>

    <p>
      For the intended public release, the publisher is Tampere
      University Foundation sr (Tampere University), and the
      developer is GPT-Lab.
    </p>

    <h2>1. Educational purpose</h2>

    <p>
      TESSA supports SMEs, AI practitioners, researchers and other
      users with general educational information about AI roles,
      risk classification, governance and obligations under
      the EU AI Act.
    </p>

    <h2>2. No legal advice or certification</h2>

    <p>
      TESSA is not a lawyer, competent authority or official
      compliance assessment service. Its answers are not legal
      advice, proof of conformity, regulatory approval or a
      substitute for independent professional assessment.
    </p>

    <h2>3. Sources and currency</h2>

    <p>
      A central knowledge source is the open-access book{" "}
      <em>Navigating Compliance: Strategic Guidance for SMEs under the EU AI Act</em>{" "}
      (knowledge date: 18 March 2026). TESSA also uses an
      illustrative AI use-case reference file. AI-generated
      answers can be inaccurate, incomplete or outdated.
    </p>

    <p>
      The initial public release uses bundled knowledge resources.
      The n8n and MCP approved-update integration is not connected
      to the ChatGPT Plugin and is planned as future development.
      TESSA cannot guarantee live access
      to the most recent legislation or guidance. Check{" "}
      <a href="https://eur-lex.europa.eu/" target="_blank" rel="noreferrer">
        EUR-Lex
      </a>{" "}
      and{" "}
      <a href="https://digital-strategy.ec.europa.eu/" target="_blank" rel="noreferrer">
        European Commission resources
      </a>{" "}
      when decisions depend on current legal requirements.
    </p>

    <h2>4. User responsibilities</h2>

    <p>
      Use TESSA lawfully and review its answers critically.
      Users should not provide unnecessary personal data,
      special-category personal data, confidential information
      or commercially sensitive information.
    </p>

    <p>
      Where possible, describe AI use cases using anonymised
      or hypothetical examples.
    </p>

    <p>
      Users remain responsible for verifying the applicability
      and accuracy of TESSA's guidance before relying on it
      for organisational or regulatory decisions.
      TESSA's outputs must not be represented as official
      legal approval or certification.
    </p>

    <h2>5. Availability and third-party platforms</h2>

    <p>
      Availability and features may change, and use of ChatGPT
      is also subject to the applicable platform terms.
      The Copilot and local versions may have different conditions.
    </p>

    <h2>6. Research materials and attribution</h2>

    <p>
      Copyright and licensing for the book, website, software
      and other research materials are governed by their
      respective applicable licences. Publication of these
      draft terms does not grant rights beyond those licences.
    </p>

    <h2>7. Publisher, liability and governing terms</h2>

    <p>
      <strong>Publisher:</strong> Tampere University Foundation sr
      (Tampere University), Finland.
    </p>

    <p>
      <strong>Developer:</strong> GPT-Lab, Tampere University.
    </p>

    <p>
      TESSA is provided as an educational and research-based
      service supporting the understanding of the EU AI Act.
      It does not provide legally binding compliance assessments,
      certification or professional legal advice.
    </p>

    <p>
      The applicable liability provisions and governing law
      will be finalised in consultation with Tampere University
      before the public release of the ChatGPT Plugin.
    </p>

    <p>
      Nothing in these terms is intended to restrict users'
      mandatory statutory rights.
    </p>

    <h2>8. Questions and revisions</h2>

    <Contacts />

    <p>
      The publisher may revise these terms to reflect material
      changes in functionality, legislation or project governance.
      The final version and its effective date will be published
      on the website after approval.
    </p>
  </>;
}



function Support() {
  return <>
    <p>
      TESSA is an AI-powered educational artifact for understanding
      the EU Artificial Intelligence Act (Regulation (EU) 2024/1689),
      developed by Chalisa Veesommai Sillberg at GPT-Lab,
      Tampere University, Finland, within the EU co-funded GENT project.
    </p>

    <p>
      For the intended public release, the publisher is Tampere
      University Foundation sr (Tampere University), and the
      developer is GPT-Lab.
    </p>

    <h2>Get help</h2>

    <p>
      Contact the TESSA team for questions about using TESSA,
      technical difficulties, unclear AI Act guidance, corrections,
      improvement proposals, accessibility or research collaboration.
    </p>

    <Contacts />

    <h2>How to report a problem</h2>

    <p>
      Please describe the problem, the TESSA version or access
      method you used, and the expected behaviour. You may
      include a short example question, but remove personal,
      confidential or commercially sensitive information
      before sending it.
    </p>

    <h2>Current ChatGPT Plugin status</h2>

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
        Last updated — 8 December 2026
      </p>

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
