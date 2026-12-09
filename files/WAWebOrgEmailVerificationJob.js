__d(
  "WAWebOrgEmailVerificationJob",
  [
    "WALogger",
    "WAWebMexClient",
    "WAWebOrgEmailVerificationJobSendMutation.graphql",
    "WAWebOrgEmailVerificationJobVerifyMutation.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ =
        e !== void 0
          ? e
          : (e = n("WAWebOrgEmailVerificationJobSendMutation.graphql")),
      f =
        s !== void 0
          ? s
          : (s = n("WAWebOrgEmailVerificationJobVerifyMutation.graphql"));
    async function g(e) {
      var t, n;
      try {
        n = await o("WAWebMexClient").fetchQuery(_, { input: { email: e } });
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-join] xwa2_org_send_email request failed",
                ])),
            )
            .sendLogs("org-join-request-failed"),
          { error: "failed", status: "error" }
        );
      }
      var r = (t = n) == null ? void 0 : t.xwa2_org_send_email;
      return (r == null ? void 0 : r.status) === "SENT" ||
        (r == null ? void 0 : r.status) === "ALREADY_VERIFIED"
        ? (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[org-join] xwa2_org_send_email ",
                "",
              ])),
            r.status,
          ),
          r.status === "SENT"
            ? { status: "sent" }
            : { status: "already_verified" })
        : y("xwa2_org_send_email", r == null ? void 0 : r.error_reason);
    }
    async function h(e, t) {
      var n, r;
      try {
        r = await o("WAWebMexClient").fetchQuery(f, {
          input: { code: t, email: e },
        });
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-join] xwa2_org_verify_email request failed",
                ])),
            )
            .sendLogs("org-join-request-failed"),
          { error: "failed", status: "error" }
        );
      }
      var a = (n = r) == null ? void 0 : n.xwa2_org_verify_email;
      return (a == null ? void 0 : a.status) === "VERIFIED"
        ? (o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[org-join] xwa2_org_verify_email VERIFIED",
              ])),
          ),
          { status: "verified" })
        : y("xwa2_org_verify_email", a == null ? void 0 : a.error_reason);
    }
    function y(e, t) {
      return (
        o("WALogger").WARN(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "[org-join] ",
              " refused: ",
              "",
            ])),
          e,
          t != null ? t : "no_payload",
        ),
        {
          error:
            t === "OTP_INVALID"
              ? "otp_invalid"
              : t === "OTP_EXPIRED"
                ? "otp_expired"
                : t === "RATE_LIMITED"
                  ? "rate_limited"
                  : "failed",
          status: "error",
        }
      );
    }
    ((l.sendOrgVerificationEmail = g), (l.verifyOrgEmail = h));
  },
  98,
);
