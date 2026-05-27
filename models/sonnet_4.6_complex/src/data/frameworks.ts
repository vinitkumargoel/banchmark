import type { Framework, FrameworkRequirement, FrameworkKey } from "../types";

export const FRAMEWORKS: Framework[] = [
  {
    id: "FW-001",
    key: "soc2",
    name: "SOC 2 Type II",
    shortName: "SOC 2",
    description: "Service Organization Control 2 – Trust Services Criteria for security, availability, processing integrity, confidentiality, and privacy.",
    version: "2017",
    totalRequirements: 61,
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-06-01T10:00:00Z",
  },
  {
    id: "FW-002",
    key: "iso27001",
    name: "ISO/IEC 27001:2022",
    shortName: "ISO 27001",
    description: "International standard for information security management systems (ISMS), providing requirements for establishing, implementing, maintaining, and improving an ISMS.",
    version: "2022",
    totalRequirements: 93,
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-06-01T10:00:00Z",
  },
  {
    id: "FW-003",
    key: "hipaa",
    name: "HIPAA Security Rule",
    shortName: "HIPAA",
    description: "Health Insurance Portability and Accountability Act security standards for protecting electronic protected health information (ePHI).",
    version: "2013",
    totalRequirements: 54,
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-06-01T10:00:00Z",
  },
  {
    id: "FW-004",
    key: "gdpr",
    name: "GDPR",
    shortName: "GDPR",
    description: "General Data Protection Regulation – EU regulation on data protection and privacy for individuals within the European Union and European Economic Area.",
    version: "2018",
    totalRequirements: 47,
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-06-01T10:00:00Z",
  },
  {
    id: "FW-005",
    key: "pci_dss",
    name: "PCI DSS v4.0",
    shortName: "PCI DSS",
    description: "Payment Card Industry Data Security Standard – requirements for organizations that handle branded credit cards.",
    version: "4.0",
    totalRequirements: 64,
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-06-01T10:00:00Z",
  },
];

const soc2Reqs: FrameworkRequirement[] = [
  { id: "REQ-SOC2-CC1.1", frameworkKey: "soc2", code: "CC1.1", category: "Control Environment", title: "COSO Principle 1", description: "The entity demonstrates a commitment to integrity and ethical values." },
  { id: "REQ-SOC2-CC1.2", frameworkKey: "soc2", code: "CC1.2", category: "Control Environment", title: "COSO Principle 2", description: "The board of directors demonstrates independence from management." },
  { id: "REQ-SOC2-CC2.1", frameworkKey: "soc2", code: "CC2.1", category: "Communication and Information", title: "COSO Principle 13", description: "The entity obtains or generates relevant, high-quality information." },
  { id: "REQ-SOC2-CC2.2", frameworkKey: "soc2", code: "CC2.2", category: "Communication and Information", title: "COSO Principle 14", description: "The entity internally communicates information." },
  { id: "REQ-SOC2-CC3.1", frameworkKey: "soc2", code: "CC3.1", category: "Risk Assessment", title: "COSO Principle 6", description: "The entity specifies objectives with sufficient clarity." },
  { id: "REQ-SOC2-CC3.2", frameworkKey: "soc2", code: "CC3.2", category: "Risk Assessment", title: "COSO Principle 7", description: "The entity identifies risks to the achievement of its objectives." },
  { id: "REQ-SOC2-CC4.1", frameworkKey: "soc2", code: "CC4.1", category: "Monitoring Activities", title: "COSO Principle 16", description: "The entity selects, develops, and performs ongoing evaluations." },
  { id: "REQ-SOC2-CC5.1", frameworkKey: "soc2", code: "CC5.1", category: "Control Activities", title: "COSO Principle 10", description: "The entity selects and develops control activities." },
  { id: "REQ-SOC2-CC6.1", frameworkKey: "soc2", code: "CC6.1", category: "Logical and Physical Access", title: "Logical Access Security", description: "The entity implements logical access security software, infrastructure, and architectures." },
  { id: "REQ-SOC2-CC6.2", frameworkKey: "soc2", code: "CC6.2", category: "Logical and Physical Access", title: "New Access Provisioning", description: "Prior to issuing access credentials, the entity registers new internal and external users." },
  { id: "REQ-SOC2-CC6.3", frameworkKey: "soc2", code: "CC6.3", category: "Logical and Physical Access", title: "Access Removal", description: "The entity authorizes, modifies, or removes access credentials based on changes in user roles." },
  { id: "REQ-SOC2-CC6.6", frameworkKey: "soc2", code: "CC6.6", category: "Logical and Physical Access", title: "External Threats", description: "The entity implements controls to prevent or detect and act upon the introduction of unauthorized software." },
  { id: "REQ-SOC2-CC6.7", frameworkKey: "soc2", code: "CC6.7", category: "Logical and Physical Access", title: "Transmission Protection", description: "The entity restricts the transmission, movement, and removal of information to authorized internal and external users and processes." },
  { id: "REQ-SOC2-CC7.1", frameworkKey: "soc2", code: "CC7.1", category: "System Operations", title: "Vulnerabilities Detection", description: "To meet its objectives, the entity uses detection and monitoring procedures to identify changes to configurations." },
  { id: "REQ-SOC2-CC7.2", frameworkKey: "soc2", code: "CC7.2", category: "System Operations", title: "Anomalies and Incidents", description: "The entity monitors system components and the operation of those components for anomalies." },
  { id: "REQ-SOC2-CC8.1", frameworkKey: "soc2", code: "CC8.1", category: "Change Management", title: "Change Management Process", description: "The entity authorizes, designs, develops or acquires, configures, documents, tests, approves, and implements changes to infrastructure." },
  { id: "REQ-SOC2-CC9.1", frameworkKey: "soc2", code: "CC9.1", category: "Risk Mitigation", title: "Risk Mitigation Activities", description: "The entity identifies, selects, and develops risk mitigation activities." },
  { id: "REQ-SOC2-CC9.2", frameworkKey: "soc2", code: "CC9.2", category: "Risk Mitigation", title: "Vendor Risk Management", description: "The entity assesses and manages risks associated with vendors and business partners." },
];

const iso27001Reqs: FrameworkRequirement[] = [
  { id: "REQ-ISO-A5.1", frameworkKey: "iso27001", code: "A.5.1", category: "Information Security Policies", title: "Policies for information security", description: "A set of policies for information security shall be defined." },
  { id: "REQ-ISO-A5.2", frameworkKey: "iso27001", code: "A.5.2", category: "Information Security Policies", title: "Review of the policies", description: "The policies for information security shall be reviewed at planned intervals." },
  { id: "REQ-ISO-A6.1", frameworkKey: "iso27001", code: "A.6.1", category: "Organization of Information Security", title: "Information security roles", description: "All information security responsibilities shall be defined and allocated." },
  { id: "REQ-ISO-A8.1", frameworkKey: "iso27001", code: "A.8.1", category: "Asset Management", title: "Inventory of assets", description: "Assets associated with information and information processing facilities shall be identified." },
  { id: "REQ-ISO-A9.1", frameworkKey: "iso27001", code: "A.9.1", category: "Access Control", title: "Access control policy", description: "An access control policy shall be established, documented and reviewed." },
  { id: "REQ-ISO-A9.2", frameworkKey: "iso27001", code: "A.9.2", category: "Access Control", title: "User access management", description: "A formal user registration and de-registration process shall be implemented." },
  { id: "REQ-ISO-A9.4", frameworkKey: "iso27001", code: "A.9.4", category: "Access Control", title: "System and application access control", description: "Access to systems and applications shall be controlled by an access control policy." },
  { id: "REQ-ISO-A10.1", frameworkKey: "iso27001", code: "A.10.1", category: "Cryptography", title: "Cryptographic controls", description: "A policy on the use of cryptographic controls for protection of information shall be developed and implemented." },
  { id: "REQ-ISO-A12.1", frameworkKey: "iso27001", code: "A.12.1", category: "Operations Security", title: "Operational procedures and responsibilities", description: "Operating procedures shall be documented and made available to all users who need them." },
  { id: "REQ-ISO-A12.6", frameworkKey: "iso27001", code: "A.12.6", category: "Operations Security", title: "Technical vulnerability management", description: "Information about technical vulnerabilities of information systems shall be obtained in a timely fashion." },
  { id: "REQ-ISO-A13.1", frameworkKey: "iso27001", code: "A.13.1", category: "Communications Security", title: "Network security management", description: "Networks shall be managed and controlled to protect information in systems and applications." },
  { id: "REQ-ISO-A14.1", frameworkKey: "iso27001", code: "A.14.1", category: "System Acquisition", title: "Security requirements of information systems", description: "The information security related requirements shall be included in the requirements for new information systems." },
  { id: "REQ-ISO-A16.1", frameworkKey: "iso27001", code: "A.16.1", category: "Incident Management", title: "Management of information security incidents", description: "Responsibilities and procedures shall be established to ensure a quick, effective, and orderly response to information security incidents." },
  { id: "REQ-ISO-A17.1", frameworkKey: "iso27001", code: "A.17.1", category: "Business Continuity", title: "Information security continuity", description: "The organization shall determine its requirements for information security and the continuity of information security management." },
  { id: "REQ-ISO-A18.1", frameworkKey: "iso27001", code: "A.18.1", category: "Compliance", title: "Compliance with legal requirements", description: "All relevant legislative statutory, regulatory, contractual requirements and the organization's approach to meet these requirements shall be explicitly identified." },
];

const hipaaReqs: FrameworkRequirement[] = [
  { id: "REQ-HIPAA-164.308a1", frameworkKey: "hipaa", code: "164.308(a)(1)", category: "Administrative Safeguards", title: "Security Management Process", description: "Implement policies and procedures to prevent, detect, contain, and correct security violations." },
  { id: "REQ-HIPAA-164.308a3", frameworkKey: "hipaa", code: "164.308(a)(3)", category: "Administrative Safeguards", title: "Workforce Security", description: "Implement policies and procedures to ensure that all members of its workforce have appropriate access to ePHI." },
  { id: "REQ-HIPAA-164.308a5", frameworkKey: "hipaa", code: "164.308(a)(5)", category: "Administrative Safeguards", title: "Security Awareness Training", description: "Implement a security awareness and training program for all members of its workforce." },
  { id: "REQ-HIPAA-164.308a6", frameworkKey: "hipaa", code: "164.308(a)(6)", category: "Administrative Safeguards", title: "Security Incident Procedures", description: "Implement policies and procedures to address security incidents." },
  { id: "REQ-HIPAA-164.310a1", frameworkKey: "hipaa", code: "164.310(a)(1)", category: "Physical Safeguards", title: "Facility Access Controls", description: "Implement policies and procedures to limit physical access to its electronic information systems and facility." },
  { id: "REQ-HIPAA-164.310c", frameworkKey: "hipaa", code: "164.310(c)", category: "Physical Safeguards", title: "Workstation Security", description: "Implement physical safeguards for all workstations that access ePHI." },
  { id: "REQ-HIPAA-164.312a1", frameworkKey: "hipaa", code: "164.312(a)(1)", category: "Technical Safeguards", title: "Access Control", description: "Implement technical policies and procedures for electronic information systems that maintain ePHI." },
  { id: "REQ-HIPAA-164.312b", frameworkKey: "hipaa", code: "164.312(b)", category: "Technical Safeguards", title: "Audit Controls", description: "Implement hardware, software, and procedural mechanisms that record and examine activity." },
  { id: "REQ-HIPAA-164.312e1", frameworkKey: "hipaa", code: "164.312(e)(1)", category: "Technical Safeguards", title: "Transmission Security", description: "Implement technical security measures to guard against unauthorized access to ePHI being transmitted." },
];

const gdprReqs: FrameworkRequirement[] = [
  { id: "REQ-GDPR-Art5", frameworkKey: "gdpr", code: "Art. 5", category: "Principles", title: "Principles relating to processing", description: "Personal data shall be processed lawfully, fairly and in a transparent manner." },
  { id: "REQ-GDPR-Art13", frameworkKey: "gdpr", code: "Art. 13", category: "Data Subject Rights", title: "Information to be provided", description: "Where personal data are collected from the data subject, the controller shall provide information." },
  { id: "REQ-GDPR-Art25", frameworkKey: "gdpr", code: "Art. 25", category: "Data Protection", title: "Data protection by design and by default", description: "The controller shall implement appropriate technical and organisational measures." },
  { id: "REQ-GDPR-Art30", frameworkKey: "gdpr", code: "Art. 30", category: "Records", title: "Records of processing activities", description: "Each controller shall maintain a record of processing activities under its responsibility." },
  { id: "REQ-GDPR-Art32", frameworkKey: "gdpr", code: "Art. 32", category: "Security", title: "Security of processing", description: "The controller and processor shall implement appropriate technical and organisational measures." },
  { id: "REQ-GDPR-Art33", frameworkKey: "gdpr", code: "Art. 33", category: "Breach Notification", title: "Notification of a personal data breach", description: "In the case of a personal data breach, the controller shall notify the supervisory authority." },
];

const pciReqs: FrameworkRequirement[] = [
  { id: "REQ-PCI-1.1", frameworkKey: "pci_dss", code: "Req 1", category: "Network Security", title: "Install and maintain network security controls", description: "Network security controls are established, configured, and maintained." },
  { id: "REQ-PCI-2.1", frameworkKey: "pci_dss", code: "Req 2", category: "Secure Configurations", title: "Apply secure configurations to all system components", description: "Processes and mechanisms for applying secure configurations are defined and understood." },
  { id: "REQ-PCI-3.1", frameworkKey: "pci_dss", code: "Req 3", category: "Data Protection", title: "Protect stored account data", description: "Account data storage is kept to a minimum." },
  { id: "REQ-PCI-4.1", frameworkKey: "pci_dss", code: "Req 4", category: "Encryption", title: "Protect cardholder data with cryptography", description: "Processes and mechanisms for protecting cardholder data with cryptography are defined and understood." },
  { id: "REQ-PCI-6.1", frameworkKey: "pci_dss", code: "Req 6", category: "Secure Systems", title: "Develop and maintain secure systems and software", description: "Security vulnerabilities are identified and addressed." },
  { id: "REQ-PCI-7.1", frameworkKey: "pci_dss", code: "Req 7", category: "Access Control", title: "Restrict access to system components and cardholder data", description: "Processes and mechanisms for restricting access are defined and understood." },
  { id: "REQ-PCI-8.1", frameworkKey: "pci_dss", code: "Req 8", category: "Authentication", title: "Identify users and authenticate access to system components", description: "Processes and mechanisms for identifying users and authenticating access are defined and understood." },
  { id: "REQ-PCI-10.1", frameworkKey: "pci_dss", code: "Req 10", category: "Logging", title: "Log and monitor all access to system components and cardholder data", description: "Logging mechanisms and the ability to track user activities are in place." },
  { id: "REQ-PCI-11.1", frameworkKey: "pci_dss", code: "Req 11", category: "Testing", title: "Test security of systems and networks regularly", description: "Processes and mechanisms for regularly testing security are defined and understood." },
  { id: "REQ-PCI-12.1", frameworkKey: "pci_dss", code: "Req 12", category: "Information Security", title: "Support information security with organizational policies", description: "An information security policy that governs and provides direction for protection of the entity's information assets." },
];

export const FRAMEWORK_REQUIREMENTS: FrameworkRequirement[] = [
  ...soc2Reqs,
  ...iso27001Reqs,
  ...hipaaReqs,
  ...gdprReqs,
  ...pciReqs,
];

export function getRequirementsByFramework(key: FrameworkKey): FrameworkRequirement[] {
  return FRAMEWORK_REQUIREMENTS.filter((r) => r.frameworkKey === key);
}
