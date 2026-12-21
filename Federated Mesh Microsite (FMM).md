# Federated Mesh Microsite (FMM)
## Version 0.1 Draft Specification

**Author:** JD Redding  
**Status:** Draft 0.1  
**Architecture:** Local-first, relational, dynamically routed peer-to-peer communication  
**Scope:** Encrypted text communication, discovery, presence, routing, and failure reporting

---

# 1. Purpose

Federated Mesh Microsite (FMM) is a lightweight, browser-operated communication network.

Its purpose is to enable participants to discover and communicate with one another through locally maintained relationships without requiring a central directory, permanent relay, or governing authority.

FMM prioritizes:

1. Local autonomy.
2. Dynamic network construction.
3. Minimal persistent dependencies.
4. Low-overhead communication.
5. Graceful degradation.
6. Transport independence.
7. Extensibility.

**Foundational principle:**

> Store relationships locally. Discover routes dynamically. Verify connectivity through current evidence. Bounce when unreachable.

---

# 2. Architectural Model

## 2.1 Node

An FMM node is an active browser application operated by a participant.

A node:

- Activates when the participant starts it.
- Deactivates when the participant closes or stops it.
- Maintains a persistent local trusted-contact list.
- Constructs temporary network knowledge during operation.
- Participates in message forwarding according to local policy.
- Publishes its current presence through a participant-controlled flag page.

Standalone applications and persistent server nodes are reserved for future extensions.

## 2.2 Persistent and ephemeral state

FMM distinguishes two kinds of state.

| State | Contents | Lifetime |
|---|---|---|
| Persistent trusted core | Identity, trusted peers, presence-page references, local policy | Survives sessions |
| Ephemeral network state | Active peers, discovered routes, temporary forwarding information | Active session only |

Closing a node discards ephemeral network state.

It does not erase trusted relationships.

## 2.3 Network topology

The network is represented as a time-dependent graph:

$$
G(t)=(V(t),E(t))
$$

Where:

- \(G(t)\): Observed network at time \(t\).
- \(V(t)\): Active participating nodes.
- \(E(t)\): Currently usable communication relationships.

The graph is reconstructed dynamically.

No node is required to maintain a complete global network map.

---

# 3. Identity and Cryptography

## 3.1 Identity

Each initial browser installation maintains a persistent cryptographic identity.

FMM v0.1 shall support:

- Local key generation.
- Public-key identity.
- Digital signatures.
- Public-key encryption.
- Identity verification.
- Secure private-key storage and export.

The protocol shall not invent new cryptographic algorithms.

Existing, reviewed cryptographic standards and libraries shall be used.

## 3.2 Public presence information

A participant's flag page publishes:

```json
{
  "protocol": "fmm",
  "version": "0.1",
  "node_id": "<key-derived-id>",
  "identity": {
    "algorithm": "Ed25519",
    "public_key": "<encoded-key>"
  },
  "encryption": {
    "algorithm": "X25519",
    "public_key": "<encoded-key>"
  },
  "presence": {
    "status": "online",
    "expires": "<timestamp>"
  },
  "endpoints": [],
  "extensions": [],
  "signature": "<signature>"
}
```

This is a proposed logical schema. Canonical serialization, cryptographic encoding, and signature coverage must be finalized before implementation.

The public record must not contain private keys or credentials.

## 3.3 Identity verification

A trusted contact's identity is established through its public key, not merely its name or URL.

Presence records must be authenticated.

Changing hosting providers must not require changing cryptographic identity.

---

# 4. Presence and Flag Pages

## 4.1 Activation

When a node activates:

1. Load the trusted core.
2. Initialize cryptographic identity.
3. Publish or renew presence.
4. Check trusted contacts' flag pages.
5. Establish available connections.
6. Begin network participation.

## 4.2 Presence states

| State | Meaning |
|---|---|
| ONLINE | Fresh authenticated presence and verified connectivity |
| OFFLINE | Explicitly deactivated |
| EXPIRED | Presence renewal has expired |
| UNKNOWN | Presence cannot currently be verified |

A fresh flag page alone does not prove end-to-end reachability.

## 4.3 Heartbeats

Active nodes periodically renew their presence records.

Each record contains an expiration time.

If renewal stops, the record eventually expires.

This avoids depending on browser shutdown events.

## 4.4 Hosting independence

Flag pages may be published through independently selected compatible services.

No specific hosting provider is mandatory.

**Open implementation requirement:** The initial publisher and signaling adapter must be defined and tested. A static page alone cannot establish every browser-to-browser connection.

---

# 5. Trusted Core and Onboarding

## 5.1 Trusted-contact list

Every participant maintains a locally controlled contact list.

Example:

```json
{
  "version": "fmm-trust/1",
  "contacts": [
    {
      "name": "Bob",
      "node_id": "<bob-id>",
      "public_key": "<bob-key>",
      "presence_url": "<bob-flag-url>"
    }
  ]
}
```

The list must support:

- Import.
- Export.
- Addition.
- Removal.
- Identity verification.

A plain-text representation shall be supported.

## 5.2 Onboarding

New participants obtain their initial connection information from an existing participant or another independently trusted source.

No global registration authority is required.

Once connected, the node may discover additional reachable participants.

Discovered participants are not automatically added to the trusted core.

---

# 6. Routing Protocol

## 6.1 General behavior

FMM uses bounded, on-demand, multi-hop discovery.

The initial routing strategy is progressive expanding-ring discovery.

The network shall not maintain a mandatory global routing table.

## 6.2 Discovery procedure

1. Check direct connectivity.
2. Check temporary route hints.
3. Begin limited discovery.
4. Expand the search if necessary.
5. Stop when a valid route is found.
6. Return failure when the search budget is exhausted.

## 6.3 Message priority

| Priority | Discovery behavior |
|---|---|
| NORMAL | Minimal search |
| ELEVATED | Expanded search |
| EMERGENCY | Exceptional, extended search |

Exact hop, time, and traffic limits are configurable implementation parameters.

Emergency requests are rate-limited.

Nodes independently determine which priorities they honor.

## 6.4 Local forwarding autonomy

Each node controls:

- Whether forwarding is enabled.
- Accepted priority levels.
- Maximum forwarding traffic.
- Discovery limits.
- Temporary forwarding suspension.

No remote participant can compel another node to exceed its local resource limits.

---

# 7. Message Protocol

## 7.1 Message envelope

All protocol messages use a versioned envelope.

```json
{
  "protocol": "fmm",
  "version": "0.1",
  "message_id": "<unique-id>",
  "type": "MESSAGE",
  "source": "<node-id>",
  "destination": "<node-id>",
  "priority": "NORMAL",
  "hop_limit": 4,
  "expires": "<timestamp>",
  "payload_encoding": "fmm.text/1",
  "payload": "<encrypted-payload>"
}
```

The schema illustrates required fields rather than final wire encoding.

Implementations must authenticate relevant routing and message fields to prevent unauthorized alteration.

## 7.2 Core message types

| Type | Purpose |
|---|---|
| `DISCOVER` | Search for a destination |
| `FOUND` | Report a discovered route |
| `CONNECT` | Request communication |
| `ACCEPT` | Accept communication |
| `REJECT` | Reject communication |
| `MESSAGE` | Carry encrypted text |
| `ACK` | Confirm receipt |
| `BOUNCE` | Report delivery failure |

## 7.3 Duplicate suppression

Each message has a unique identifier.

Nodes maintain temporary records of recently processed identifiers.

Repeated discovery requests must not circulate indefinitely.

## 7.4 Delivery states

```text
PENDING
ROUTING
DELIVERED
BOUNCED
EXPIRED
```

An acknowledgment must identify the message being acknowledged.

A route-discovery success does not constitute message delivery.

---

# 8. Failure Handling

## 8.1 Connection failure

When a next-hop connection fails:

1. Check the affected node's flag page.
2. Validate its presence record.
3. Mark the failed connection unavailable.
4. Remove dependent temporary route hints.
5. Attempt bounded alternative discovery.
6. Bounce if delivery remains impossible.

## 8.2 Bounce messages

```json
{
  "protocol": "fmm",
  "version": "0.1",
  "type": "BOUNCE",
  "message_id": "<original-message-id>",
  "reason": "NO_ROUTE",
  "retryable": true
}
```

Other failure reasons may include:

- `DESTINATION_OFFLINE`
- `ROUTE_EXPIRED`
- `HOP_LIMIT`
- `POLICY_REJECTED`
- `CONNECTION_FAILED`

Bounce delivery itself is best-effort.

If no return route exists, the sender eventually marks the request expired.

Previously bounced messages are not automatically retransmitted.

---

# 9. Communication and Transport

## 9.1 Core communication

FMM v0.1 supports bounded encrypted text messages.

The initial protocol does not require built-in file transfers.

## 9.2 Control and data separation

The relational mesh provides:

- Discovery.
- Presence verification.
- Routing requests.
- Connection negotiation.
- Text messaging.
- Delivery acknowledgments.
- Failure reporting.

External applications may provide:

- Bulk file transfer.
- FTP or secure file-transfer alternatives.
- IPFS distribution.
- Offline exchange.
- Other application-specific services.

## 9.3 Direct connectivity

Direct peer-to-peer communication is preferred.

Optional relay technologies may be introduced through extensions.

No permanent relay or TURN service is a mandatory network dependency.

---

# 10. Versioned Extension Interfaces

This section defines the extension architecture without requiring those extensions to be implemented in v0.1.

## 10.1 Extension identification

Each extension receives:

- A unique identifier.
- A version.
- A capability declaration.
- A compatibility requirement.

Example:

```json
{
  "id": "fmm.transport.webrtc",
  "version": "1.0",
  "capabilities": [
    "direct-connect",
    "encrypted-channel"
  ]
}
```

## 10.2 Transport interface

```typescript
interface FMMTransportV1 {
  readonly id: string;
  readonly version: string;

  connect(peer: PeerDescriptor): Promise<Connection>;

  send(
    connection: Connection,
    data: Uint8Array
  ): Promise<void>;

  disconnect(connection: Connection): Promise<void>;
}
```

## 10.3 Encoding interface

```typescript
interface FMMEncodingV1 {
  readonly id: string;
  readonly version: string;

  encode(data: Uint8Array): Uint8Array;

  decode(data: Uint8Array): Uint8Array;
}
```

Reserved implementations:

- UTF-8 text.
- Base64.
- Binary attachments.
- Structured data formats.

## 10.4 Discovery interface

```typescript
interface FMMDiscoveryV1 {
  readonly id: string;
  readonly version: string;

  discover(
    destination: string,
    budget: DiscoveryBudget
  ): Promise<DiscoveryResult>;
}
```

Future discovery implementations may include:

- Alternative expanding-ring strategies.
- Distributed hash tables.
- Local-network discovery.
- Other peer-discovery mechanisms.

## 10.5 Storage interface

```typescript
interface FMMStorageV1 {
  readonly id: string;
  readonly version: string;

  put(data: Uint8Array): Promise<string>;

  get(reference: string): Promise<Uint8Array>;
}
```

Reserved implementations include:

- Local storage.
- IPFS.
- External storage providers.
- Offline artifact exchange.

## 10.6 Compatibility rules

1. Unknown optional extensions must not prevent core communication.
2. Extensions must declare supported versions.
3. Unsupported capabilities must produce explicit errors.
4. Extensions must not silently override local forwarding policies.
5. Core message semantics must remain transport-independent.
6. Extension identifiers and version numbers must be stable within a published specification.
7. Incompatible protocol versions must fail explicitly rather than silently reinterpret messages.

---

# 11. Privacy and Security

FMM v0.1 provides encrypted message contents.

It does not provide anonymity.

Intermediate nodes may observe:

- Source identity.
- Destination identity.
- Routing information.
- Connection activity.
- Message timing.

Participants must receive an explicit privacy notice.

Additional security requirements include:

- Authenticated presence records.
- Verified public keys.
- Replay protection.
- Duplicate suppression.
- Rate limiting.
- Resource limits.
- Safe handling of untrusted input.
- Protection against unauthorized key replacement.

Advanced metadata concealment remains outside v0.1.

---

# 12. Minimal Network Test Plan

## 12.1 Test environment

Use six independently activated browser nodes:

- Alice
- Bob
- Carol
- David
- Elizabeth
- Zeno

Each node maintains its own trusted-contact list.

The test environment must support controlled connection failures and independently observable message events.

## 12.2 Functional tests

| Test | Procedure | Pass condition |
|---|---|---|
| T01 | Activate Alice | Node initializes |
| T02 | Publish Alice's flag | Authenticated presence becomes available |
| T03 | Activate Bob | Alice discovers Bob |
| T04 | Restart Alice | Trusted core persists |
| T05 | Connect six nodes | Multi-hop topology forms |
| T06 | Alice discovers Zeno | Valid route returned |
| T07 | Alice sends text | Zeno decrypts correct message |
| T08 | Zeno acknowledges | Alice receives valid ACK |
| T09 | Repeat discovery request | Duplicates suppressed |
| T10 | Disconnect David | Route failure detected |
| T11 | Check David's flag | Expired/offline state recognized |
| T12 | Provide alternate route | Delivery succeeds through alternative |
| T13 | Remove alternate route | Message bounces or expires |
| T14 | Restore David | Connectivity rediscovered |
| T15 | Restart all nodes | Ephemeral maps rebuilt |
| T16 | Disable emergency forwarding | Local policy honored |

## 12.3 Security tests

| Test | Expected result |
|---|---|
| S01: Modified message | Authentication fails |
| S02: Invalid presence signature | Record rejected |
| S03: Replayed message | Duplicate rejected |
| S04: Expired presence | Not accepted as fresh |
| S05: Unknown public key substitution | Identity verification fails |
| S06: Excessive discovery requests | Local limits enforced |
| S07: Malformed protocol message | Safely rejected |
| S08: Unsupported extension | Core operation remains available |

## 12.4 Failure tests

Test the following conditions independently:

1. Browser closes normally.
2. Browser crashes.
3. Presence publisher becomes unavailable.
4. Intermediate node disconnects.
5. Destination disconnects.
6. Acknowledgment is lost.
7. Network partitions.
8. A forwarding node rejects elevated priority.
9. No valid route exists.

Record:

- Discovery success or failure.
- Number of forwarded control messages.
- Number of nodes contacted.
- Search depth.
- Delivery acknowledgment status.
- Bounce status.
- Network recovery behavior.

## 12.5 Performance measurements

The MVP should measure:

$$
C_d=\text{discovery messages per request}
$$

$$
H_d=\text{hops traversed during discovery}
$$

$$
T_d=\text{discovery completion time}
$$

$$
P_s=\frac{\text{successful deliveries}}{\text{attempted deliveries}}
$$

These metrics allow comparison between routing strategies without assuming that a particular strategy is optimal.

---

# 13. MVP Acceptance Criteria

FMM v0.1 is considered functionally successful when:

1. Independent browser nodes activate.
2. Presence pages are published and authenticated.
3. Trusted-contact lists persist.
4. Multi-hop discovery operates without a global directory.
5. Encrypted text reaches a distant participant.
6. The destination acknowledges receipt.
7. Routing remains bounded.
8. Duplicate requests are suppressed.
9. Failed connections trigger presence verification.
10. Alternative routes are attempted.
11. Unreachable messages bounce or expire.
12. Local forwarding policies are respected.
13. Temporary network knowledge disappears on shutdown.
14. Restarted nodes reconstruct their available network.
15. No particular relay or hosting provider is required for every participant.

---

# 14. Implementation Decisions Still Open

The conceptual architecture is now defined, but several implementation details remain unresolved.

| Item | Required before implementation |
|---|---|
| Presence publisher | Choose initial publishing mechanism |
| Browser signaling | Define how peers exchange connection setup information |
| Cryptographic profile | Select interoperable algorithms and message framing |
| Canonical encoding | Define exactly which bytes are signed |
| Message size | Establish maximum core payload |
| Heartbeat interval | Establish renewal and expiration defaults |
| Routing budgets | Establish normal/elevated/emergency defaults |
| Node discovery | Specify the first working discovery adapter |
| Return routing | Specify ACK and bounce propagation |
| Browser storage | Specify secure persistence and key recovery |

These should be settled in a technical implementation profile, not left to individual developers to guess.

---

# 15. Foundational Design Statement

> Federated Mesh Microsite is a local-first, dynamically constructed communication network.
>
> Participants maintain persistent trusted relationships while discovering temporary network connectivity through independently published presence records.
>
> Communication routes emerge through bounded, multi-hop discovery and are continuously subject to verification and revision.
>
> Each participant retains independent control over forwarding behavior, resource consumption, and network participation.
>
> The foundational protocol provides encrypted text communication, acknowledgments, and explicit delivery-failure reporting.
>
> Additional transports, storage systems, encoding mechanisms, and applications may extend the network without becoming mandatory dependencies.
>
> FMM does not require a permanent global routing table, centralized membership authority, compulsory relay, or universal governance institution.

# Appendix A: Federated Discovery, Public Directories, and Presence Relocation

**Project:** Federated Mesh Microsite (FMM)  
**Specification:** v0.1  
**Author:** JD Redding  
**Status:** Exploratory, Non-Normative  
**Implementation:** Deferred

## A.1. Purpose

This appendix records potential extensions to FMM involving:

1. Multiple independent federated networks.
2. Cross-federation communication.
3. Optional public flag-page repositories.
4. Web-crawler-based discovery.
5. Relocatable presence pages.
6. Identity independence from hosting location.
7. Decentralized discovery without mandatory registration.

These concepts are reserved for future investigation and do not modify FMM v0.1.

## A.2. Multiple Federated Networks

FMM may eventually support multiple independently operated federated networks.

Each federation may maintain its own:

- Participants.
- Trusted-contact relationships.
- Discovery mechanisms.
- Forwarding policies.
- Local governance.
- Public directories.

A participant may belong to multiple federations simultaneously.

Such participants may provide communication paths between otherwise separate networks.

**Principle:** Interoperability between federations shall not require unified governance.

### Open Questions

- How are federation boundaries represented?
- Can a node advertise membership in multiple federations?
- How are forwarding policies reconciled across boundaries?
- Can participants restrict cross-federation routing?
- How can federations communicate without exposing private contact lists?

## A.3. Optional Public Flag-Page Directories

Independent participants or organizations may publish directories containing references to publicly advertised FMM presence pages.

These repositories may provide:

- Node discovery.
- Public-key lookup.
- Presence-page locations.
- Supported protocol versions.
- Publicly advertised capabilities.

Directory participation remains voluntary.

A participant may:

- Appear in multiple directories.
- Remain unlisted.
- Remove a listing.
- Change directory providers.
- Continue operating without any directory.

**Principle:** A directory provides discoverability, not identity authority.

### Open Questions

- Should directories accept voluntary submissions?
- Should listings require cryptographic verification?
- How should outdated entries expire?
- How should directory operators handle removal requests?
- How can malicious or misleading listings be identified?

## A.4. Web-Crawler-Based Discovery

Publicly accessible FMM presence pages may be discoverable through web crawlers.

A future crawler extension could identify compatible presence records and construct a searchable index.

Potential indexed information includes:

- Public node identifier.
- Public identity key.
- Presence-page URL.
- Protocol version.
- Supported extensions.

Crawler discovery does not establish current connectivity.

**Discoverability and reachability remain separate properties.**

### Privacy Considerations

Public crawling must not automatically expose:

- Private trusted-contact lists.
- Nonpublic relationships.
- Private cryptographic material.
- Unpublished federation memberships.

Crawler indexing should respect explicit publication and exclusion policies.

## A.5. Presence-Page Relocation

FMM identities should remain independent of presence-page hosting locations.

A participant may relocate a flag page without changing their cryptographic identity.

For example:

    Previous:
    https://example-a.org/alice/flag.json

    Current:
    https://example-b.net/alice/flag.json

The relocation may be announced through a digitally signed record.

### Proposed Extension Identifier

`fmm.presence.relocation/1`

### Illustrative Relocation Record

    {
      "protocol": "fmm",
      "extension": "fmm.presence.relocation/1",
      "node_id": "<public-key-derived-id>",
      "previous": "<previous-presence-url>",
      "current": "<current-presence-url>",
      "timestamp": "<timestamp>",
      "signature": "<identity-key-signature>"
    }

The signature should authenticate the relocation information.

The exact canonical encoding and verification rules remain to be specified.

### Open Questions

- How do trusted contacts discover a relocation?
- What happens when the previous hosting provider disappears?
- Can multiple presence locations remain active?
- How are conflicting relocation records resolved?
- How are stale or malicious relocation announcements rejected?

## A.6. Identity, Location, and Connectivity

Future FMM revisions should preserve three independent concepts.

| Concept | Definition |
|---|---|
| Identity | Persistent cryptographic identification of a participant |
| Location | Current published presence-page reference |
| Connectivity | Currently verified ability to communicate |

A change in location does not necessarily change identity.

A loss of connectivity does not necessarily invalidate identity.

A participant may publish multiple locations without requiring multiple identities.

This distinction supports portable participation across changing infrastructure.

## A.7. Reserved Extension Identifiers

The following identifiers are proposed reservations, not finalized protocol registrations.

| Extension | Purpose |
|---|---|
| `fmm.discovery.directory/1` | Optional public presence directories |
| `fmm.discovery.crawler/1` | Public web-based discovery |
| `fmm.presence.relocation/1` | Authenticated presence relocation |
| `fmm.federation.bridge/1` | Cross-federation connectivity |
| `fmm.federation.membership/1` | Optional federation membership declarations |

Extensions remain optional and must not become prerequisites for foundational FMM communication.

## A.8. Architectural Principles

Future development should preserve:

1. No mandatory global directory.
2. No exclusive identity authority.
3. No permanent hosting-provider dependency.
4. No compulsory federation membership.
5. Independent local forwarding policies.
6. Cryptographically verifiable identity.
7. Relocatable presence information.
8. Optional and replaceable discovery mechanisms.
9. Separation between discovery and connectivity.
10. Interoperability without institutional assimilation.

## A.9. Future Investigation

The following subjects are deferred:

- Signed relocation chains.
- Multiple simultaneous presence publishers.
- Distributed directory replication.
- Crawler indexing protocols.
- Federation bridging.
- Cross-federation routing policies.
- Public discovery privacy.
- Directory poisoning and impersonation resistance.
- Identity recovery after hosting loss.
- Interoperability between independent directory implementations.

## A.10. Status

**This appendix is exploratory and non-normative.**

It records possible extensions without establishing implementation obligations.

FMM v0.1 remains focused on:

- Browser-operated nodes.
- Persistent trusted-contact lists.
- Renewable presence records.
- Dynamic relational discovery.
- Bounded multi-hop routing.
- Encrypted text communication.
- Acknowledgments and bounce-back errors.
- Independent local forwarding policies.

The proposals in this appendix may be incorporated into later specifications following separate technical evaluation.

