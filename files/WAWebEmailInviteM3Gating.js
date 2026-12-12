__d(
  "WAWebEmailInviteM3Gating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_email_invites_server_send_enabled",
      );
    }
    function s() {
      return (
        e() &&
        o("WAWebABProps").getABPropConfigValue("web_email_invites_m3_enabled")
      );
    }
    ((l.isEmailInviteServerSendEnabled = e), (l.isEmailInviteM3Enabled = s));
  },
  98,
);
