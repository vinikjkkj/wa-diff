__d(
  "WAWebHatchCredentialCandidates",
  ["WAWebHatchDecisionKinds", "WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = o("WAWebHatchJsonReaders").readBool(e, "ok");
      if (n === !1) return { kind: "refused", reason: "daemon" };
      var r = o("WAWebHatchJsonReaders").readObject(
          n === !0 ? o("WAWebHatchJsonReaders").readObject(e, "result") : e,
          "approval",
        ),
        a = s(r, t);
      if (a != null) return { kind: "refused", reason: a };
      var i = o("WAWebHatchJsonReaders").readObject(
          r,
          "browser_credential_selection",
        ),
        l = o("WAWebHatchJsonReaders").readArray(i, "candidates");
      return l == null
        ? { kind: "refused", reason: "no_choice" }
        : {
            kind: "ok",
            value: {
              origin: o("WAWebHatchJsonReaders").trimToNull(
                o("WAWebHatchJsonReaders").readTrimmedString(i, "origin"),
              ),
              candidates: u(l.map(c).filter(Boolean)),
            },
          };
    }
    function s(e, t) {
      var n = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "approval_id"),
      );
      if (n != null && n !== t) return "other_approval";
      var r = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "status"),
      );
      return r == null || r.toLowerCase() === "pending" ? null : "settled";
    }
    function u(e) {
      var t = new Set();
      return e.filter(function (e) {
        var n = !t.has(e.credentialId);
        return (t.add(e.credentialId), n);
      });
    }
    function c(e) {
      var t,
        n,
        r = (n = o("WAWebHatchJsonReaders")).trimToNull(
          n.readTrimmedString(e, "credential_id"),
        ),
        a = n.trimToNull(n.readTrimmedString(e, "label"));
      return r == null || a == null
        ? null
        : {
            credentialId: r,
            label: a,
            decisionKinds: new Set(
              ((t = o("WAWebHatchJsonReaders").readArray(
                e,
                "decision_options",
              )) != null
                ? t
                : []
              ).filter(function (e) {
                return typeof e == "string";
              }),
            ),
          };
    }
    function d(e, t) {
      var n = e.credentialSelection;
      return n == null || t == null
        ? e.decisionOptions
        : n.decisionOptions.filter(function (e) {
            return (
              o("WAWebHatchDecisionKinds").isHatchDenyKind(e.kind) ||
              t.decisionKinds.has(e.kind)
            );
          });
    }
    function m(e, t) {
      return t.some(function (t) {
        return (
          o("WAWebHatchDecisionKinds").isHatchAllowKind(t.kind) &&
          e.decisionKinds.has(t.kind)
        );
      });
    }
    ((l.decodeHatchCredentialCandidates = e),
      (l.hatchCredentialDecisionOptions = d),
      (l.hatchCredentialCanAllow = m));
  },
  98,
);
