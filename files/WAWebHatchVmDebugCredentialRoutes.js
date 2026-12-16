__d(
  "WAWebHatchVmDebugCredentialRoutes",
  ["WAWebHatchVmDebugRedact", "WAWebHatchVmTransport"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "<redacted>",
      u = new Set(
        [
          [
            "account_ids",
            "agent_permission",
            "api_key",
            "app_target",
            "auth_intent",
          ],
          ["authorization_url", "authorize_url", "available"],
          ["capture_authorization", "client_id", "client_secret", "code"],
          ["connected", "connector", "connectors", "create_request_id"],
          ["credential_type", "custom_header", "deleted", "delivery_id"],
          [
            "display_name",
            "error",
            "expires_at_ms",
            "field",
            "fields",
            "fragment",
          ],
          [
            "hosts",
            "id",
            "idempotency_key",
            "invitation_url",
            "invite_b64",
            "iss",
          ],
          [
            "issuer_domain",
            "items",
            "key",
            "label",
            "lifetime",
            "message",
            "mode",
          ],
          ["muse_id", "muse_name", "name", "next_cursor", "oauth_bootstrap"],
          ["offered_preset", "ok", "opened_at_ms", "opened_id", "operation"],
          ["origins", "page_url", "password_present", "path"],
          ["pending_remote_confirmation", "person", "person_name", "placement"],
          ["presented_in", "protected", "protected_field_names", "provider"],
          [
            "query_param",
            "reason",
            "received_at_ms",
            "recipient",
            "recipient_id",
          ],
          [
            "recipient_name",
            "redirect_uri",
            "registration_url",
            "replace_existing",
          ],
          ["replaced", "result", "revoke_url", "scope", "session_id", "state"],
          [
            "status",
            "token_endpoint_auth_method",
            "token_proxy",
            "token_refresh",
          ],
          ["token_url", "updated", "url_path_segment", "user_id", "username"],
          ["value"],
        ].flat(),
      ),
      c = new Set(
        [
          (e = o("WAWebHatchVmTransport")).JarvisPaths.PEERS_INBOX,
          e.JarvisPaths.PEERS_INBOX_FETCH,
          e.JarvisPaths.PEERS_INVITES,
          e.JarvisPaths.PEERS_INVITES_ACCEPT,
          e.JarvisPaths.PEERS_INVITES_OPEN,
          e.JarvisPaths.PEERS_INVITES_OPENED,
          e.JarvisPaths.PEERS_MAILBOX_SEND,
          e.JarvisPaths.WALLET_PAYMENT_VERIFICATION_CALLBACK,
          e.JarvisPaths.WALLET_PAYMENT_VERIFICATION_START,
          e.JarvisPaths.WALLET_PREFERENCE_SAVE,
        ].map(e.serializeJarvisPath),
      );
    function d(e, t) {
      return e === "authd" || c.has(t.split(/[?#]/, 1)[0]);
    }
    function m(e) {
      return o("WAWebHatchVmDebugRedact").encodeVmDebugBody(e, function (e) {
        return p(o("WAWebHatchVmDebugRedact").redactValue(e));
      });
    }
    function p(e) {
      return typeof e == "string"
        ? e === "" || e === s
          ? e
          : "<string, " + e.length + " chars>"
        : typeof e == "number"
          ? "<number>"
          : Array.isArray(e)
            ? e.map(p)
            : e != null && typeof e == "object"
              ? _(e)
              : e;
    }
    function _(e) {
      var t = 0;
      return Object.fromEntries(
        Object.entries(e).map(function (e) {
          var n = e[0],
            r = e[1];
          return [u.has(n) ? n : "<key " + ++t + ">", p(r)];
        }),
      );
    }
    ((l.VM_DEBUG_CREDENTIAL_PATHS = c),
      (l.isVmDebugCredentialRoute = d),
      (l.outlineVmBody = m));
  },
  98,
);
