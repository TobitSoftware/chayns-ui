# December 2026 Bodywork release review

The approved A1–C8 decisions ship through the existing Changesets workflow.
The Core release includes the inline calendar, field enhancements, ranges
and number motion, upload, media, navigation, feedback, and views composed
by the eight Business product patterns. Each public component has a usage
guide and Storybook examples. The Business adapters own business data,
permissions, persistence and side effects.

## Version plan

| Package | npm latest on 2026-12-03 | Next version |
| --- | --- | --- |
| @chayns-ui/core | 0.15.0 | 0.16.0 |
| @chayns-ui/business | 0.1.2 | 0.2.0 |
| @chayns-ui/tokens | 0.10.0 | 0.11.0 |
| @chayns-ui/layout | 0.10.3 | 0.10.4 |

The versions are calculated by `changeset status --since=origin/main`.
The GitHub workflow on `main` first updates the Changesets Version Packages
PR. After that PR is merged, `release.yml` publishes using npm Trusted
Publishing. Package manifests in the feature commits retain their current
versions until that workflow applies the changesets.

## Evidence and limits

The release verification covers 278 unit tests, 223 Storybook cases,
Chromium and WebKit runtime and native control behavior, CSS files in the
tarballs, and React 18/19 consumers. In the separate reference run all
configured computed properties matched for 42 Bodywork/Storybook pairs,
three densities and both browser engines. The app supplies the image detail
markup through the controlled ImageGallery slot. The generic Dialog and Drawer
remain outside this release. The browser checks certify the measured states
and semantics. Full visual equivalence of every state and manual assistive
technology sign-off are separate from automated evidence.

## Remote state

The local commits are prepared for the standard workflow. GitHub accepted
an anonymous HTTPS read. The SSH remote rejected the configured identity and
an HTTPS dry-run push required credentials. No branch or package was published
from this workspace. An authenticated GitHub connection with write access is
required to start the release workflow.
