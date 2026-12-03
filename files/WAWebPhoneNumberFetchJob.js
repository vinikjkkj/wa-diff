__d(
  "WAWebPhoneNumberFetchJob",
  ["WAWebContactSyncPrivacyHints", "WAWebMexPhoneNumberFetch"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o("WAWebContactSyncPrivacyHints").getUsyncPrivacyHint(e);
      return o("WAWebMexPhoneNumberFetch").mexPhoneNumberFetch(e, {
        tcToken: t == null ? void 0 : t.tcToken,
        commonGroupId: t == null ? void 0 : t.commonGid,
      });
    }
    l.phoneNumberFetchJob = e;
  },
  98,
);
