__d(
  "WACommonMessageBase",
  ["WAFrankingTypes", "WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        r,
        a = e.folderMixin,
        i = e.frankingMixin,
        l = e.id,
        s = e.metaHideDecryptionPlaceholderMixin,
        u = e.offlineMixin,
        c = e.t,
        d = i == null ? void 0 : i.frankingReportingTagElementValue,
        m =
          i == null || (n = i.clientFrankingTagMixin) == null
            ? void 0
            : n.frankingFrankingTagElementValue;
      return {
        stanzaId: l,
        serverTs: o("WATimeUtils").castToUnixTime(c),
        offline: u == null ? void 0 : u.offline,
        fbFolderId: a == null ? void 0 : a.folderId,
        hideDecryptionFailure:
          (s == null ? void 0 : s.metaDecryptFail) === "hide",
        frankingTag:
          m == null ? null : o("WAFrankingTypes").castToFrankingTag(m),
        reportingTag:
          d == null ? null : o("WAFrankingTypes").castToReportingTag(d),
        internalTestConfig:
          (r = e.internalTestMixin) == null ? void 0 : r.testConfig,
        edit: t,
      };
    }
    l.transformMessageParsedRequest = e;
  },
  98,
);
