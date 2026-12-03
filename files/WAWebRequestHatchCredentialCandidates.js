__d(
  "WAWebRequestHatchCredentialCandidates",
  [
    "WALogger",
    "WAWebHatchCredentialCandidates",
    "WAWebHatchVmConnection",
    "WAWebNullFunc",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 1e4,
      u = 404;
    async function c(e) {
      var t = await o("WAWebHatchVmConnection")
        .connectHatchVmApi()
        .catch(o("WAWebNullFunc").returnNull);
      if (t == null) return (p("session"), null);
      var n = await t.approvalDetail(e, { timeoutMs: s });
      return d(n, e);
    }
    function d(e, t) {
      if (e.kind === "Rejected" && e.statusCode === u) return null;
      if (e.kind !== "Ok") return (p(m(e)), null);
      var n = o(
        "WAWebHatchCredentialCandidates",
      ).decodeHatchCredentialCandidates(e.value, t);
      return n.kind === "ok"
        ? n.value
        : (n.reason !== "settled" && p("refused." + n.reason), null);
    }
    function m(e) {
      return e.kind === "Rejected"
        ? e.statusCode != null
          ? "http." + e.statusCode
          : "rejected.no_status"
        : e.kind;
    }
    function p(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-credential-candidates/read-failed reason=",
              "",
            ])),
          t,
        )
        .sendLogs("hatch-credential-candidates-read-failed");
    }
    l.requestHatchCredentialCandidates = c;
  },
  98,
);
