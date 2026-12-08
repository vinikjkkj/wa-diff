__d(
  "WAWebOrgStatusTarget",
  ["WAWebProtobufsE2E.pb"],
  function (t, n, r, o, a, i, l) {
    var e = "org",
      s = /^[1-9][0-9]{0,18}$/,
      u = "9223372036854775807",
      c = { type: "ordinary" },
      d = { type: "invalid" };
    function m(t) {
      if (!p(t)) return c;
      var n = t.audienceMetadata,
        r = t.statusOrgId,
        o = t.statusSetting;
      return o === e && r != null && _(r) && h(n, r)
        ? { type: "org", orgId: r }
        : d;
    }
    function p(t) {
      var n = t.audienceMetadata,
        r = t.statusOrgId,
        o = t.statusSetting;
      return o === e || r != null || g(n);
    }
    function _(e) {
      return s.test(e) && (e.length < u.length || e <= u);
    }
    function f(e) {
      var t = e == null ? void 0 : e.orgId;
      return (e == null ? void 0 : e.audienceType) ===
        o("WAWebProtobufsE2E.pb")
          .ContextInfo$StatusAudienceMetadata$AudienceType.ORG &&
        t != null &&
        _(t)
        ? t
        : null;
    }
    function g(e) {
      return (
        (e == null ? void 0 : e.audienceType) ===
          o("WAWebProtobufsE2E.pb")
            .ContextInfo$StatusAudienceMetadata$AudienceType.ORG ||
        (e == null ? void 0 : e.orgId) != null
      );
    }
    function h(e, t) {
      return e == null
        ? !1
        : e.audienceType ===
            o("WAWebProtobufsE2E.pb")
              .ContextInfo$StatusAudienceMetadata$AudienceType.ORG &&
            e.orgId === t &&
            e.listName == null &&
            e.listEmoji == null;
    }
    ((l.getReceivedOrgStatusTarget = m),
      (l.namesOrgTarget = p),
      (l.isCanonicalOrgId = _),
      (l.getStatusOrgId = f));
  },
  98,
);
