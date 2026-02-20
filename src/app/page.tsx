export default function Home() {
  return (
    <main style={{
      maxWidth: 860,
      margin: "48px auto",
      padding: "0 20px",
      fontFamily:
        'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
      lineHeight: 1.55,
    }}>
      <h1>Gog OAuth Helper – Privacy Policy</h1>
      <p><strong>Last updated:</strong> 2026-02-20</p>

      <p>
        This page describes how the <strong>Gog OAuth Helper</strong> (a personal automation tool run by the
        account owner) handles data when connecting to Google APIs (e.g. Gmail, Calendar) via OAuth.
      </p>

      <h2>Who operates this app</h2>
      <p>
        This is a <strong>personal app</strong> used only by the owner of the Google account that authorises it.
        It is not offered as a public service.
      </p>

      <h2>Data accessed</h2>
      <p>
        Depending on the permissions you grant, the app may access:
      </p>
      <ul>
        <li>Gmail metadata and/or message content (e.g. subjects, recipients, body) to search, summarise, or send messages.</li>
        <li>Google Calendar event metadata and/or details to read upcoming events or create/update events.</li>
      </ul>

      <h2>How data is used</h2>
      <ul>
        <li>To perform actions you explicitly request (e.g. “search my sent mail”, “summarise unread”, “create event”).</li>
        <li>To store minimal local state needed for operation (e.g. OAuth tokens, cursors, cached IDs).</li>
      </ul>

      <h2>Data storage</h2>
      <p>
        Data is processed and stored on the operator’s machines and/or chosen hosting provider.
        The app may store OAuth tokens (including refresh tokens) so you do not need to re-authorise frequently.
      </p>

      <h2>Data sharing</h2>
      <p>
        The operator does not sell your data. Data is not shared with third parties except:
      </p>
      <ul>
        <li>Google, as required to access Google APIs.</li>
        <li>Service providers used to run the app (e.g. hosting, logging) to the extent necessary for operation.</li>
      </ul>

      <h2>Security</h2>
      <p>
        Reasonable measures are taken to protect data and credentials. However, no method of transmission or
        storage is 100% secure.
      </p>

      <h2>Data retention</h2>
      <p>
        Data is retained only as long as needed to operate the app and fulfil requested tasks. You can revoke
        access at any time from your Google Account settings.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions, contact the operator at: <strong>stopa (at) gmail.com</strong>
      </p>

      <hr style={{ margin: "40px 0" }} />

      <p style={{ fontSize: 14, color: "#555" }}>
        Note: This policy is provided for OAuth consent screen requirements for a personal-use application.
      </p>
    </main>
  );
}
