# SYNK Web & CRM - Technical Deep Dive

## Overview
SYNK Web is the administrative and commercial backbone of the SYNK ecosystem. It serves a triple purpose:
1.  **Public Branding**: A high-conversion landing page for both artists and studios.
2.  **SaaS Onboarding**: A complex, multi-step wizard for studio registration and fintech enrollment.
3.  **Core CRM**: An internal management tool for studio moderation, commercial prospecting, and system configuration.

## Technical Architecture

### Frontend Excellence
-   **Framework**: Next.js 15+ (App Router) for optimal performance and SEO.
-   **Styling**: Tailwind CSS 4, leveraging the latest CSS capabilities for a premium look with zero runtime overhead.
-   **Animations**: Framer Motion for high-end micro-interactions and page transitions.
-   **Internationalization**: `next-intl` for full SEO-friendly multilingual support (FR/EN).

### The CRM Infrastructure
The admin section is protected by a robust RBAC (Role-Based Access Control) system, verifying `is_admin` status from the Supabase profile via Server Components.

#### 1. Commercial Prospecting Engine
Automates the studio acquisition funnel:
-   **Pipeline Management**: Five-stage status tracking (`to_contact` to `registered`).
-   **Contextual Actions**: Integrated Instagram/Email/Phone shortcuts.
-   **Follow-up Logic**: Smart date tracking for next relance and automated status updates.
-   **Collaborative Notes**: Shared internal logs for ஒவ்வொரு prospect.

#### 2. Studio Moderation & Governance
-   **Verification Workflow**: Custom interface to review studio identities, equipment, and legal documents.
-   **Moderation Tools**: One-click approval or rejection with structured reasoning (sent to studio owners).
-   **Ghost Studio Management**: Ability to seed the platform with verified data before official onboarding.

### The SaaS Onboarding Wizard
A 7-step industrial-grade registration process:
-   **Step 1-3**: Basic info, Geo-coding (location mapping), and Pricing strategy.
-   **Step 4 (Media)**: Client-side image processing. Converts uploads to WebP and applies smart compression to save storage costs and improve mobile app loading times.
-   **Step 6 (Fintech)**: Deep Stripe Connect integration. Collects complex business data (SIRET, business type, representative details) and synchronizes it with Stripe's KYC requirements.
-   **Step 7 (Preview)**: Real-time generation of the studio profile as it will appear in the mobile app.

## Key Challenges & Solutions
-   **State Management in Wizard**: Implemented a `StudioWizardProvider` using React Context to maintain draft state across steps, with automated persistence to Supabase.
-   **Security**: Strict separation of Admin routes using Next.js Middleware and Server-side auth checks.
-   **Performance**: Aggressive use of React Server Components to minimize the client-side bundle for the landing page while maintaining a rich dynamic app for the CRM.
