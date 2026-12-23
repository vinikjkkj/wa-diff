__d(
  "WAWebPhoneNumberSharingSettingsUI",
  [
    "WAWebPhoneNumberSharingPrivacyLists",
    "WAWebPhoneNumberSharingSettingsAvailability",
    "WAWebPhoneNumberSharingSettingsRefresh",
    "WAWebPhoneNumberSharingSettingsRequests",
    "WAWebSchemaPrivacyDisallowedList",
    "WAWebUserPrefsGeneral",
    "err",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    async function e() {
      if (
        !(await o(
          "WAWebPhoneNumberSharingSettingsAvailability",
        ).isPhoneNumberSharingSettingsAvailable())
      )
        throw r("err")("phone-number-sharing: settings unavailable");
      return (
        await o(
          "WAWebPhoneNumberSharingSettingsRefresh",
        ).refreshPhoneNumberSharingSettings(),
        s()
      );
    }
    function s() {
      return o(
        "WAWebPhoneNumberSharingSettingsRequests",
      ).enqueuePhoneNumberSharingSettingsRequest(async function () {
        var e = o(
            "WAWebSchemaPrivacyDisallowedList",
          ).getPrivacyDisallowedListTable(),
          t = await Promise.all([
            e.get("pn_sharing:deny"),
            e.get("pn_sharing:allow"),
            e.get("pn_sharing:contact_exclude"),
          ]),
          n = t[0],
          a = t[1],
          i = t[2];
        if (n == null || n.id !== "pn_sharing:deny")
          throw r("err")("phone-number-sharing: missing deny list");
        if (a == null || a.id !== "pn_sharing:allow")
          throw r("err")("phone-number-sharing: missing allow list");
        if (i == null || i.id !== "pn_sharing:contact_exclude")
          throw r("err")("phone-number-sharing: missing contact exclusions");
        return {
          setting: r("nullthrows")(
            o("WAWebUserPrefsGeneral").getUserPrivacySettings()
              .phoneNumberSharing,
          ),
          denyCount: n.disallowedList.length,
          allowCount: a.allowedList.length,
          contactExcludeCount: i.excludedContacts.length,
        };
      });
    }
    function u(e) {
      return o(
        "WAWebPhoneNumberSharingSettingsRequests",
      ).enqueuePhoneNumberSharingSettingsRequest(async function () {
        var t = await o("WAWebSchemaPrivacyDisallowedList")
          .getPrivacyDisallowedListTable()
          .get(e);
        if (t == null) throw r("err")("phone-number-sharing: missing list");
        return {
          dhash: t.dhash,
          entries: o(
            "WAWebPhoneNumberSharingPrivacyLists",
          ).getPhoneNumberSharingListEntries(t),
        };
      });
    }
    ((l.loadPhoneNumberSharingSettings = e),
      (l.readPhoneNumberSharingSettingsSnapshot = s),
      (l.readPhoneNumberSharingList = u));
  },
  98,
);
