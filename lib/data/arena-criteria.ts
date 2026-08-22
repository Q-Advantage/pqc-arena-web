/**
 * PQC Arena — the published rating criteria.
 *
 * This file is the single source of truth for what Arena rates vendors on. It
 * drives the public criteria pages, the per-vendor assessment pages, and the
 * printable artifact sent to vendors as advance notice of the bar.
 *
 * Criteria are published *before* any vendor is rated, deliberately. That is
 * what makes a rating a procurement reference rather than an attack, and it is
 * what gives a vendor a fair chance to meet it.
 *
 * WHAT THIS FILE IS NOT: it contains no vendor, no assessment, and no tier
 * assignment. Those are held separately and are not part of the public site.
 *
 * CITATION DISCIPLINE. Every reference carries how well it was actually
 * verified:
 *   "confirmed"           — primary source text was read directly
 *   "search-corroborated" — consistent across sources; primary text not read
 *   "unverified"          — named for completeness, NOT checked; a lead, never
 *                           a citation
 * Do not upgrade a reference without actually reading the source. An uncited
 * identity block is the same failure mode as a fabricated measurement.
 */

export const METHODOLOGY_VERSION = "1.0";

/* ------------------------------------------------------------ vendor scope */

/**
 * The four kinds of supplier Arena rates.
 *
 * This is also the scoping axis for requirements: not every requirement
 * applies to every kind of vendor, and pretending otherwise would either
 * punish an HSM vendor for lacking a raw SDK or let a library vendor off the
 * hook for a certification it genuinely needs. A requirement with no
 * `appliesTo` applies to all four.
 */
export type VendorCategory = "library-sdk" | "hsm" | "pki-ca" | "tls-network";

export const VENDOR_CATEGORIES: { id: VendorCategory; label: string; blurb: string }[] = [
  {
    id: "library-sdk",
    label: "Library / SDK",
    blurb: "Commercial PQC cryptographic libraries and developer SDKs.",
  },
  {
    id: "hsm",
    label: "HSM",
    blurb: "Hardware security modules shipping post-quantum firmware.",
  },
  {
    id: "pki-ca",
    label: "PKI / CA",
    blurb: "Certificate authorities and PKI platforms with PQC issuance.",
  },
  {
    id: "tls-network",
    label: "TLS / network",
    blurb: "Network and transport security products shipping PQC support.",
  },
];

/* -------------------------------------------------------------- references */

export type ReferenceVerification = "confirmed" | "search-corroborated" | "unverified";

export interface CriterionReference {
  label: string;
  url: string;
  /** YYYY-MM-DD — when this source was actually checked. Empty if never. */
  retrieved: string;
  verification: ReferenceVerification;
  note?: string;
}

// Hoisted so the same source is cited identically everywhere it appears.

const FIPS_203: CriterionReference = {
  label: "NIST FIPS 203 — Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)",
  url: "https://csrc.nist.gov/pubs/fips/203/final",
  retrieved: "2026-08-13",
  verification: "confirmed",
  note: "Published 2024-08-13. Parameter sets ML-KEM-512 / 768 / 1024.",
};

const FIPS_204: CriterionReference = {
  label: "NIST FIPS 204 — Module-Lattice-Based Digital Signature Standard (ML-DSA)",
  url: "https://csrc.nist.gov/pubs/fips/204/final",
  retrieved: "2026-08-13",
  verification: "confirmed",
  note: "Published 2024-08-13.",
};

const FIPS_205: CriterionReference = {
  label: "NIST FIPS 205 — Stateless Hash-Based Digital Signature Standard (SLH-DSA)",
  url: "https://csrc.nist.gov/pubs/fips/205/final",
  retrieved: "2026-08-13",
  verification: "confirmed",
  note: "Published 2024-08-13. Based on SPHINCS+.",
};

const CMVP: CriterionReference = {
  label: "NIST/CCCS Cryptographic Module Validation Program (CMVP)",
  url: "https://csrc.nist.gov/projects/cryptographic-module-validation-program",
  retrieved: "2026-08-13",
  verification: "confirmed",
  note:
    "Joint NIST + Canadian Centre for Cyber Security programme. Publishes a public Validated Modules " +
    "search and a separate Modules In Process list; currently prioritises FIPS 140-3 submissions.",
};

const BSI_TR_02102_1: CriterionReference = {
  label: "BSI TR-02102-1 — Cryptographic Mechanisms: Recommendations and Key Lengths",
  url: "https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Publications/TechGuidelines/TG02102/BSI-TR-02102-1.pdf",
  retrieved: "2026-08-12",
  verification: "confirmed",
  note: "Version 2026-01, dated 23 Jan 2026. Germany's recommendation set.",
};

const ANSSI_PQC: CriterionReference = {
  label: "ANSSI views on the Post-Quantum Cryptography transition (2023 follow-up)",
  url: "https://cyber.gouv.fr/en/publications/follow-position-paper-post-quantum-cryptography",
  retrieved: "2026-08-12",
  verification: "confirmed",
  note: "France's position. Notably requires hybridisation where PQ protection is relevant.",
};

const CNSA_2_0: CriterionReference = {
  label: "NSA Commercial National Security Algorithm Suite 2.0 (CNSA 2.0)",
  url: "https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF",
  retrieved: "2026-08-12",
  verification: "search-corroborated",
  note:
    "Direct PDF read was blocked (HTTP 403) when last attempted; contents corroborated across " +
    "secondary sources only. Do not upgrade without reading the primary.",
};

const OTHER_JURISDICTIONS: CriterionReference = {
  label: "Other national PQC programmes (e.g. South Korea KpqC, Japan CRYPTREC)",
  url: "",
  retrieved: "",
  verification: "unverified",
  note:
    "Named as leads only — neither programme's published standard has been checked by this project. " +
    "A conformance claim against either must be verified against that body's own document before it " +
    "is scored, never mapped onto NIST's.",
};

const ACVP: CriterionReference = {
  label: "NIST Automated Cryptographic Validation Protocol (ACVP) / CAVP algorithm testing",
  url: "https://csrc.nist.gov/projects/cryptographic-algorithm-validation-program",
  retrieved: "",
  verification: "search-corroborated",
  note:
    "The algorithm-level validation programme that sits beneath module validation. Primary " +
    "programme text not read in the session that recorded this entry.",
};

const IETF_HYBRID_TLS: CriterionReference = {
  label: "IETF — Hybrid key exchange in TLS 1.3 (draft-ietf-tls-hybrid-design)",
  url: "https://datatracker.ietf.org/doc/draft-ietf-tls-hybrid-design/",
  retrieved: "",
  verification: "search-corroborated",
  note:
    "The interoperability reference for hybrid key exchange. Draft status and the exact codepoint " +
    "set move; check the datatracker entry before scoring a conformance claim against it.",
};

const OQS: CriterionReference = {
  label: "Open Quantum Safe — liboqs and its provider/integration list",
  url: "https://openquantumsafe.org/",
  retrieved: "",
  verification: "search-corroborated",
  note:
    "Used both as an interoperability reference and as a source of candidate vendors. It is a " +
    "research project, not a standards body — presence on its list is evidence of integration, " +
    "never of conformance.",
};

const NIST_ADDITIONAL_SIGS: CriterionReference = {
  label: "NIST post-quantum programme — additional algorithms (HQC, FN-DSA)",
  url: "https://csrc.nist.gov/projects/post-quantum-cryptography",
  retrieved: "",
  verification: "search-corroborated",
  note:
    "HQC was selected as an additional KEM and FN-DSA (FALCON) remains pending a final standard. " +
    "Draft/final status changes; verify against the programme page before scoring a roadmap claim.",
};

const EU_CRA: CriterionReference = {
  label: "EU Cyber Resilience Act — Regulation (EU) 2024/2847",
  url: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj",
  retrieved: "",
  verification: "search-corroborated",
  note:
    "Cited for the software-bill-of-materials and update-path obligations that make crypto-agility " +
    "a procurement question rather than an engineering preference. Primary text not read here.",
};

const CYCLONEDX_CBOM: CriterionReference = {
  label: "CycloneDX — Cryptography Bill of Materials (CBOM)",
  url: "https://cyclonedx.org/capabilities/cbom/",
  retrieved: "",
  verification: "search-corroborated",
  note: "The interchange format Arena treats as satisfying a machine-readable inventory requirement.",
};

const CABF_BR: CriterionReference = {
  label: "CA/Browser Forum — Baseline Requirements",
  url: "https://cabforum.org/working-groups/server/baseline-requirements/documents/",
  retrieved: "",
  verification: "search-corroborated",
  note: "Applies to publicly trusted CAs only. Primary text not read in this session.",
};

/* --------------------------------------------------------------- criteria */

export interface CriterionRequirement {
  /** Stable slug, unique within its criterion. Used as a deep-link anchor. */
  id: string;
  text: string;
  /** Nested detail, where one requirement genuinely decomposes. */
  subPoints?: string[];
  /**
   * Which vendor categories this requirement applies to. Omitted means all
   * four. Scoping is not a softening — a requirement that does not apply is
   * not assessed, and never counts against a vendor.
   */
  appliesTo?: VendorCategory[];
  /** Citations specific to this requirement, beyond the criterion's own. */
  references?: CriterionReference[];
}

export interface ArenaCriterion {
  id: string;
  number: number;
  name: string;
  /** One line: what this dimension asks. */
  definition: string;
  /** Itemized and concrete: what is actually checked. */
  requirements: CriterionRequirement[];
  /** Where the evidence for this dimension comes from. */
  dataSource: string;
  /**
   * Set when failing this dimension overrides every other score. Text states
   * the failure condition and its consequence.
   */
  conformanceGate?: string;
  references: CriterionReference[];
}

export const ARENA_CRITERIA: ArenaCriterion[] = [
  {
    id: "algorithm-correctness",
    number: 1,
    name: "Algorithm correctness & standards conformance",
    definition:
      "Does the implementation actually compute the standardised algorithm correctly, against whichever standard it claims conformance to?",
    requirements: [
      {
        id: "kat-vectors",
        text: "Passes known-answer tests and test vectors for the final standardised parameter sets.",
        subPoints: [
          "ML-KEM keygen, encapsulation and decapsulation against FIPS 203 vectors.",
          "ML-DSA keygen, sign and verify against FIPS 204 vectors.",
          "SLH-DSA sign and verify against FIPS 205 vectors, where the vendor claims support.",
          "Decapsulation on a malformed or adversarial ciphertext fails closed, rather than returning a usable shared secret.",
        ],
        references: [FIPS_203, FIPS_204, FIPS_205],
      },
      {
        id: "final-parameters",
        text: "Ships the final standardised parameter sets — not draft or round-3 Kyber / Dilithium naming and parameters.",
        subPoints: [
          "Marketing and documentation use the standardised names, so a buyer can tell which is implemented.",
          "Where a pre-final implementation is still shipped for compatibility, it is labelled as such rather than presented as conformant.",
        ],
        references: [FIPS_203, FIPS_204],
      },
      {
        id: "non-nist-claims",
        text: "A conformance claim against a non-NIST national standard is checked against that body's own published document, never silently mapped onto NIST's.",
        references: [BSI_TR_02102_1, ANSSI_PQC, CNSA_2_0, OTHER_JURISDICTIONS],
      },
      {
        id: "identifiers-oids",
        text: "Algorithm identifiers and OIDs match the standard the vendor claims.",
        subPoints: [
          "Certificate and protocol encodings use the registered identifiers, not vendor-private ones.",
          "Where a vendor-private identifier is unavoidable, it is documented and its scope stated.",
        ],
        appliesTo: ["pki-ca", "tls-network", "hsm"],
      },
      {
        id: "third-party-validation",
        text: "Algorithm-level validation by an external programme, where one exists for the algorithm in question.",
        appliesTo: ["hsm", "library-sdk"],
        references: [ACVP],
      },
      {
        id: "deviation-disclosure",
        text: "Any deviation from standardised parameters is disclosed by the vendor rather than discovered by a reviewer.",
      },
    ],
    dataSource:
      "Independent testing (Q-Shield) plus the relevant national standard body's own published test vectors.",
    conformanceGate:
      "Failing known-answer tests against the standard it claims, or still shipping pre-final parameter sets past a stated deadline, results in Underperform regardless of how the vendor scores on every other dimension.",
    references: [FIPS_203, FIPS_204, FIPS_205, BSI_TR_02102_1, ANSSI_PQC, OTHER_JURISDICTIONS],
  },

  {
    id: "measured-performance",
    number: 2,
    name: "Independently measured performance",
    definition:
      "What does the implementation actually cost to run, measured by someone with no stake in the answer?",
    requirements: [
      {
        id: "primitive-timings",
        text: "Keygen / encapsulate / decapsulate and keygen / sign / verify timings, measured rather than quoted.",
        subPoints: [
          "Reported with a distribution, not a single mean — median, p95 and p99 at a stated iteration count.",
          "Measured on named hardware, at a stated liboqs or library version, traceable to a reproducible public run.",
        ],
      },
      {
        id: "cross-architecture",
        text: "Measured on more than one architecture (x86-64 and ARM) so the numbers travel to the reader's estate.",
      },
      {
        id: "protocol-level",
        text: "Handshake-level cost measured in situ, not inferred by adding primitive timings together.",
        appliesTo: ["tls-network", "pki-ca"],
      },
      {
        id: "size-check",
        text: "Key, ciphertext and signature sizes checked against the standard rather than taken from the datasheet.",
        references: [FIPS_203, FIPS_204, FIPS_205],
      },
      {
        id: "hsm-throughput",
        text: "Operations per second under sustained load, and the point at which the device saturates.",
        appliesTo: ["hsm"],
      },
      {
        id: "not-testable",
        text: "Where an implementation is not independently testable, that is recorded as not assessed — never inferred from the vendor's own published figures, and never scored as zero.",
      },
    ],
    dataSource:
      "Q-Shield, Q-Advantage's daily benchmark harness — measurements taken on named hardware and published openly.",
    references: [],
  },

  {
    id: "protocol-integration",
    number: 3,
    name: "Protocol integration depth",
    definition: "Is this a raw primitive library, or something that actually terminates a real protocol?",
    requirements: [
      {
        id: "integration-surface",
        text: "Raw algorithm library only, versus integration into TLS, QUIC, SSH or IPsec.",
        subPoints: [
          "Which protocols are supported, and at which layer the vendor's code sits.",
          "Whether integration is a supported product or a reference sample.",
        ],
      },
      {
        id: "hybrid-kex",
        text: "Hybrid key exchange supported, and available in production rather than behind a branch or a flag.",
        references: [IETF_HYBRID_TLS, ANSSI_PQC],
      },
      {
        id: "pq-authentication",
        text: "Post-quantum authentication — signatures in the handshake and in the certificate chain — not only key exchange.",
        subPoints: [
          "Key exchange alone addresses harvest-now-decrypt-later. It does not address a forged chain.",
          "Where PQ authentication is not yet offered, whether the vendor says so plainly.",
        ],
      },
      {
        id: "issuance-chain",
        text: "PQC and hybrid certificate issuance actually reaches a usable chain, including intermediates and revocation.",
        appliesTo: ["pki-ca"],
        references: [CABF_BR],
      },
      {
        id: "integration-docs",
        text: "Integration is documented for practitioners — configuration, supported suites, failure modes — not only announced in a press release.",
      },
    ],
    dataSource: "Public documentation, plus independent testing wherever a testable endpoint or SDK exists.",
    references: [IETF_HYBRID_TLS, OQS],
  },

  {
    id: "crypto-agility",
    number: 4,
    name: "Crypto-agility",
    definition:
      "Can a customer change algorithms later without re-architecting — the question every regulator is converging on?",
    requirements: [
      {
        id: "configurable-algorithms",
        text: "Algorithms are selectable through configuration rather than compiled in.",
      },
      {
        id: "multiple-families",
        text: "More than one algorithm family is supported for the same function, so a break in one is survivable.",
        subPoints: [
          "Lattice and hash-based signatures both available, rather than a single lattice bet.",
          "For KEMs, whether anything other than ML-KEM is offered.",
        ],
        references: [NIST_ADDITIONAL_SIGS],
      },
      {
        id: "replacement-path",
        text: "A documented path exists for replacing an algorithm after deployment, including what happens to data already protected.",
      },
      {
        id: "hybrid-and-classical",
        text: "Hybrid and classical-only modes can both be expressed, since jurisdictions differ on which is required.",
        references: [ANSSI_PQC, BSI_TR_02102_1],
      },
      {
        id: "inventory-output",
        text: "Cryptographic inventory or bill-of-materials output is available in a machine-readable form.",
        references: [CYCLONEDX_CBOM, EU_CRA],
      },
      {
        id: "firmware-path",
        text: "Algorithm changes are deliverable as a firmware update to devices already in the field.",
        appliesTo: ["hsm"],
      },
    ],
    dataSource: "Public documentation.",
    references: [ANSSI_PQC, BSI_TR_02102_1, EU_CRA],
  },

  {
    id: "transparency",
    number: 5,
    name: "Transparency & disclosure",
    definition:
      "Does the vendor show its work — publish methodology, cite third parties, and state its own limitations?",
    requirements: [
      {
        id: "numbers-not-adjectives",
        text: "Performance claims are accompanied by actual numbers rather than adjectives.",
        subPoints: [
          '"Minimal impact", "negligible overhead" and similar phrasing, with no figure attached, scores as no claim at all.',
        ],
      },
      {
        id: "non-circular-citation",
        text: "Third-party or independent validation is cited, and the citation is not circular — a source that itself cites the vendor does not count.",
      },
      {
        id: "test-conditions",
        text: "Test conditions behind any published figure are stated: hardware, software versions, iteration counts, and what was being measured.",
      },
      {
        id: "self-disclosed-limits",
        text: "Known limitations are disclosed by the vendor rather than found by a reviewer.",
      },
      {
        id: "named-attribution",
        text: "Technical claims are attributed to named people rather than to the company in the abstract.",
      },
      {
        id: "reproducibility",
        text: "A reader with the same hardware could in principle reproduce the vendor's published figure from what is published.",
      },
    ],
    dataSource:
      "Public claims audit — reading the vendor's own published documentation, case studies and whitepapers.",
    references: [],
  },

  {
    id: "compliance-certification",
    number: 6,
    name: "Compliance & certification",
    definition: "What has actually been validated by an external body, as opposed to asserted?",
    requirements: [
      {
        id: "fips-140-3",
        text: "FIPS 140-3 validation status, checked against the public CMVP Validated Modules list.",
        appliesTo: ["hsm", "library-sdk", "pki-ca"],
        references: [CMVP],
      },
      {
        id: "three-states",
        text: "Whether a module is validated, in process, or neither — three different states, reported as such and never collapsed into “FIPS compliant”.",
        references: [CMVP],
      },
      {
        id: "certificate-scope",
        text: "The certificate's scope is read, not just its existence: what was validated is frequently narrower than what is marketed.",
        subPoints: [
          "Which module, which version, and which operational environment the certificate actually covers.",
          "Whether the PQC algorithms specifically are in scope, or only the classical ones.",
        ],
        references: [CMVP],
      },
      {
        id: "common-criteria",
        text: "Common Criteria evaluation status, with protection profile and assurance level, where applicable.",
        appliesTo: ["hsm", "pki-ca"],
      },
      {
        id: "root-programs",
        text: "Browser and OS root-program inclusion, and standing in good order with the relevant program requirements.",
        appliesTo: ["pki-ca"],
        references: [CABF_BR],
      },
      {
        id: "sector-certs",
        text: "Sector-specific certifications relevant to the vendor's stated market.",
      },
      {
        id: "cnsa-alignment",
        text: "Where CNSA 2.0 alignment is claimed, the claim matches the suite's actual algorithm and timeline requirements.",
        references: [CNSA_2_0],
      },
    ],
    dataSource: "Public certification registries.",
    references: [CMVP, CNSA_2_0, ACVP],
  },

  {
    id: "deployment-support",
    number: 7,
    name: "Deployment & support model",
    definition:
      "What is it actually like to buy, deploy and be supported on this — including whether the price is discoverable at all?",
    requirements: [
      {
        id: "pricing-discoverability",
        text: "Pricing is published, indicative, or contact-only — recorded as found, without treating contact-only as disqualifying.",
      },
      {
        id: "evaluation-access",
        text: "Trial availability and evaluation licensing: can an engineer try it before a sales conversation?",
      },
      {
        id: "contract-flexibility",
        text: "Contract flexibility — term length, exit terms, and whether migration off the product is contemplated.",
      },
      {
        id: "migration-support",
        text: "Migration support offered, and whether it is included or a separate professional-services line.",
      },
      {
        id: "self-serve-docs",
        text: "Documentation is sufficient to deploy without a sales engagement.",
      },
      {
        id: "support-sla",
        text: "Support model and response commitments are stated, including who carries the pager for a cryptographic defect.",
      },
      {
        id: "vulnerability-handling",
        text: "A published vulnerability-disclosure process, and a track record of using it.",
        subPoints: [
          "Where to report, and expected response time.",
          "Whether past advisories were published, and how quickly patches followed.",
        ],
      },
    ],
    dataSource: "Public documentation.",
    references: [],
  },

  {
    id: "interoperability",
    number: 8,
    name: "Interoperability & ecosystem",
    definition: "Does it work with anything the customer already has, or only with itself?",
    requirements: [
      {
        id: "oqs-compat",
        text: "Compatibility with liboqs and the Open Quantum Safe integrations, as an interoperability baseline.",
        references: [OQS],
      },
      {
        id: "ietf-participation",
        text: "Participation in the relevant IETF work, and conformance to the hybrid-TLS design as it stands.",
        references: [IETF_HYBRID_TLS],
      },
      {
        id: "cross-vendor",
        text: "Demonstrated interoperation with at least one independent implementation, not only with the vendor's own client.",
      },
      {
        id: "standard-formats",
        text: "Keys, certificates and messages use standard encodings that another product can consume.",
        appliesTo: ["pki-ca", "hsm", "tls-network"],
      },
      {
        id: "platform-coverage",
        text: "Language bindings, platform and architecture coverage relative to what the vendor's market actually runs.",
        appliesTo: ["library-sdk"],
      },
      {
        id: "kmip-pkcs11",
        text: "Standard integration interfaces are supported for post-quantum key types, not only for classical ones.",
        appliesTo: ["hsm"],
      },
    ],
    dataSource: "Public documentation plus Open Quantum Safe's own provider and integration list.",
    references: [OQS, IETF_HYBRID_TLS, CNSA_2_0],
  },

  {
    id: "track-record",
    number: 9,
    name: "Track-record credibility",
    definition: "Is there evidence this has been deployed and survived contact with production?",
    requirements: [
      {
        id: "named-deployment",
        text: "A named production deployment, rather than a pilot described in the abstract.",
        subPoints: [
          "Whether the customer is named, or only a sector is.",
          "Whether the deployment is production or an evaluation.",
        ],
      },
      {
        id: "case-study-data",
        text: "Published case studies contain actual data rather than only qualitative claims.",
      },
      {
        id: "partnership-vs-deployment",
        text: "Partnership and ecosystem announcements are recorded as what they are, and never counted as deployment evidence.",
      },
      {
        id: "scale-and-duration",
        text: "How long the deployment has run and at what scale, where either is discoverable.",
      },
      {
        id: "incident-history",
        text: "Publicly known incidents or defects affecting the cryptographic product, and how the vendor handled them.",
      },
    ],
    dataSource: "Public claims audit.",
    references: [],
  },

  {
    id: "roadmap-currency",
    number: 10,
    name: "Roadmap & standards currency",
    definition: "Is the vendor keeping pace with a standards landscape that is still moving?",
    requirements: [
      {
        id: "pending-algorithms",
        text: "A stated timeline for algorithms still being standardised, rather than silence.",
        references: [NIST_ADDITIONAL_SIGS],
      },
      {
        id: "standards-tracking",
        text: "Evidence the vendor tracks standards revisions, and ships against final rather than draft text.",
      },
      {
        id: "deprecation-policy",
        text: "A stated policy for deprecating an algorithm, including notice periods for customers.",
      },
      {
        id: "regulatory-timelines",
        text: "Alignment with the published regulatory timelines the vendor's market is actually held to.",
        references: [CNSA_2_0, EU_CRA],
      },
      {
        id: "roadmap-honesty",
        text: "Roadmap items are distinguishable from shipped features in the vendor's own material.",
      },
    ],
    dataSource: "Public documentation.",
    references: [NIST_ADDITIONAL_SIGS, CNSA_2_0, EU_CRA],
  },
];

/* ------------------------------------------------------------------ tiers */

/**
 * The six tiers.
 *
 * The scale is relative: a vendor is placed by comparison against its peer set
 * on each dimension, not by a points total. Several dimensions are irreducibly
 * qualitative, and a computed score would lend them a precision they do not
 * have.
 *
 * Unavailable carries `rank: null` and is deliberately not a position on the
 * scale — see the note on ArenaTier below.
 */
export type ArenaTierId =
  | "platinum"
  | "gold"
  | "silver"
  | "bronze"
  | "underperform"
  | "unavailable";

export interface ArenaTier {
  id: ArenaTierId;
  label: string;
  /**
   * Ordering rank, best first. `null` for tiers that are deliberately not a
   * position on the scale — Unavailable is an absence of signal, not a bad
   * score, and must never be sorted as though it were the bottom.
   */
  rank: number | null;
  summary: string;
}

export const ARENA_TIERS: ArenaTier[] = [
  {
    id: "platinum",
    label: "Platinum",
    rank: 1,
    summary:
      "Leads on cryptographic substance across nearly every dimension, with independently verified correctness and performance, and discloses its own limitations without being asked.",
  },
  {
    id: "gold",
    label: "Gold",
    rank: 2,
    summary:
      "Strong across most dimensions with independent verification available, and no conformance failures. Gaps exist and are visible rather than hidden.",
  },
  {
    id: "silver",
    label: "Silver",
    rank: 3,
    summary:
      "Solid on the fundamentals, with meaningful gaps — commonly in independent verification, transparency, or protocol integration depth.",
  },
  {
    id: "bronze",
    label: "Bronze",
    rank: 4,
    summary:
      "Real post-quantum capability exists, but substantiation is thin: claims outrun published evidence on several dimensions.",
  },
  {
    id: "underperform",
    label: "Underperform",
    rank: 5,
    summary:
      "Falls short on a dimension that cannot be traded off — most directly, failing correctness against the standard the vendor itself claims. A conformance gate lands a vendor here regardless of its other scores.",
  },
  {
    id: "unavailable",
    label: "Unavailable",
    rank: null,
    summary:
      "Not enough public signal to rate, and no cooperation offered. This is explicitly not a judgement about quality: a vendor here has not been found wanting, it has not been assessable. In a market this young, expect this tier to be populated rather than empty.",
  },
];

/* ---------------------------------------------------------------- helpers */

/** Tiers that represent a position on the scale, best first. */
export function rankedTiers(): ArenaTier[] {
  return ARENA_TIERS.filter((t) => t.rank !== null).sort(
    (a, b) => (a.rank as number) - (b.rank as number),
  );
}

/** The dimensions whose failure overrides every other score. */
export function conformanceGates(): ArenaCriterion[] {
  return ARENA_CRITERIA.filter((c) => c.conformanceGate != null);
}

export function getCriterion(id: string): ArenaCriterion | null {
  return ARENA_CRITERIA.find((c) => c.id === id) ?? null;
}

/** Total requirements across every dimension. */
export function requirementCount(): number {
  return ARENA_CRITERIA.reduce((n, c) => n + c.requirements.length, 0);
}

/** Whether a requirement is in scope for a given kind of vendor. */
export function appliesToCategory(r: CriterionRequirement, category: VendorCategory): boolean {
  return r.appliesTo === undefined || r.appliesTo.includes(category);
}

/** Requirements in scope for a given kind of vendor, across every dimension. */
export function requirementCountFor(category: VendorCategory): number {
  return ARENA_CRITERIA.reduce(
    (n, c) => n + c.requirements.filter((r) => appliesToCategory(r, category)).length,
    0,
  );
}

export interface CriterionCounts {
  criterion: ArenaCriterion;
  total: number;
  byCategory: Record<VendorCategory, number>;
}

/**
 * The dimension × vendor-category matrix.
 *
 * Published because the scoping is itself a claim: it says which requirements
 * a given kind of vendor is actually held to, and a vendor should be able to
 * check that we applied it consistently.
 */
export function countsMatrix(): CriterionCounts[] {
  return ARENA_CRITERIA.map((criterion) => {
    const byCategory = {} as Record<VendorCategory, number>;
    for (const { id } of VENDOR_CATEGORIES) {
      byCategory[id] = criterion.requirements.filter((r) => appliesToCategory(r, id)).length;
    }
    return { criterion, total: criterion.requirements.length, byCategory };
  });
}
