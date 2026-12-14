__d(
  "WAWebBorderlessSenderTexts",
  ["isStringNullOrEmpty"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, o) {
      var a = s(o);
      return a != null || r("isStringNullOrEmpty")(e)
        ? {
            name: a != null ? a : t,
            secondaryText: null,
            secondaryTextType: null,
          }
        : n
          ? {
              name: "~\u202F" + e,
              secondaryText: t,
              secondaryTextType: "phoneNumber",
            }
          : {
              name: t,
              secondaryText: "~\u202F" + e,
              secondaryTextType: "pushName",
            };
    }
    function s(e) {
      return r("isStringNullOrEmpty")(e.contactName)
        ? e.verifiedLevel != null &&
          e.verifiedLevel !== 0 &&
          !r("isStringNullOrEmpty")(e.verifiedName)
          ? e.verifiedName
          : null
        : e.contactName;
    }
    l.getSenderTexts = e;
  },
  98,
);
