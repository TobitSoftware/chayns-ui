# Automatische CI für Changesets-PRs

GitHub verlangt eine [Workflow-Freigabe](https://docs.github.com/en/actions/concepts/security/github_token),
wenn `GITHUB_TOKEN` einen Pull Request erstellt oder aktualisiert. Der Release-Workflow
kann dafür ein kurzlebiges Installationstoken einer GitHub App verwenden. Die reguläre
CI prüft den PR bei jedem Update mit unveränderten Leserechten. Der Merge bleibt manuell.

## Einmalige Einrichtung

1. Als Organisations-Owner die [GitHub App für TobitSoftware registrieren](https://github.com/organizations/TobitSoftware/settings/apps/new?name=chayns-ui-release&url=https%3A%2F%2Fgithub.com%2FTobitSoftware%2Fchayns-ui&public=false&webhook_active=false&contents=write&pull_requests=write).
   Die App privat lassen und Webhooks deaktivieren.
   Unter Repository permissions für **Contents** und **Pull requests** jeweils
   **Read and write** wählen. Die automatisch gewährten Metadata-Leserechte belassen.
2. Die App ausschließlich für `TobitSoftware/chayns-ui` installieren. Keine Ausnahme
   von Branch-Schutzregeln vergeben.
3. Einen privaten Schlüssel der App erzeugen. Unter **Settings → Secrets and variables
   → Actions** den vollständigen PEM-Inhalt direkt als Repository-Secret
   `RELEASE_APP_PRIVATE_KEY` hinterlegen. Den Schlüssel weder ins Repository noch in
   Logs oder Chats kopieren.
4. Zum Aktivieren die **Client ID** der App als Repository-Variable
   `RELEASE_APP_CLIENT_ID` setzen. Bei gesetzter ID und fehlendem oder ungültigem
   Schlüssel schlägt die Token-Erstellung fehl. Bei fehlender ID verwendet Changesets
   weiter `GITHUB_TOKEN` und GitHub verlangt die bisherige Freigabe.

## Kontrolle

Beim nächsten Push auf `main` mit offenem Changeset muss der Schritt
`Create repository-scoped Changesets token` erfolgreich sein. Beim Erstellen und
Aktualisieren von `changeset-release/main` muss der Job `verify` für den aktuellen
PR ohne Freigabe starten. Alte Läufe bleiben unverändert. Erst nach erfolgreicher
Prüfung mergen. Die [Regel für main](https://github.com/TobitSoftware/chayns-ui/settings/rules/29582004)
verlangt `verify` von GitHub Actions. Auch reguläre Änderungen an `main` deshalb
auf einen separaten Branch pushen und per Pull Request prüfen lassen.

Das Token wird an [Changesets](https://github.com/changesets/action) übergeben,
auch für Git-Tags und GitHub-Releases. npm verwendet weiterhin Trusted Publishing
über OIDC. Zum Deaktivieren zuerst die Variable entfernen, dann das Secret löschen
und den App-Schlüssel widerrufen.
