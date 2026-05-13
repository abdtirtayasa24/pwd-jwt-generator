# Product

## Register

product

## Users

Developers and security-conscious general users who need to quickly create credential-like values without handing them to a server. Developers are the primary audience for JWT Secrets and deployment trust, while general users should still be able to generate Passwords and PINs without understanding implementation details.

## Product Purpose

This product creates passwords, PINs, and JWT signing secrets locally in the browser. Success means users can generate, inspect, and copy a Generated Secret with confidence that it was created with strong browser cryptography and was not stored, logged, or sent anywhere.

## Brand Personality

Precise, private, technical.

## Anti-references

This should not feel like SaaS marketing, a playful or gamified password toy, or a neon hacker cliché. Avoid hype, cartoon security metaphors, fake threat theater, and decorative terminal effects that reduce trust.

## Design Principles

- Make privacy legible: the interface should repeatedly clarify that Generated Secret values stay local without becoming alarmist.
- Treat generation as a tool workflow: controls should be predictable, fast, and familiar.
- Show enough metadata to build trust: lengths, bits, bytes, format, entropy, and charset size should be visible where useful.
- Keep technical language precise but not exclusionary: developers should trust the wording, and general users should not feel blocked.
- Prefer calm confidence over spectacle: terminal-like does not mean noisy, glowing, or theatrical.

## Accessibility & Inclusion

Target practical WCAG AA contrast and keyboard operability. Inputs need visible labels, buttons need clear text or aria labels, toggles must be keyboard-accessible, and important states should not rely on color alone. Respect reduced-motion preferences by keeping motion subtle and non-essential.
