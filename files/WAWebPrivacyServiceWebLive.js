__d(
  "WAWebPrivacyServiceWebLive",
  [
    "JSResourceForInteraction",
    "WAWebAccountSyncJob",
    "WAWebApiPrivacyDisallowedList",
    "WAWebPrivacyService",
    "WAWebQueryPrivacyDisallowedListUtil",
    "WAWebSetPrivacyJob",
    "WebDi.Async",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = r("JSResourceForInteraction"))(
        "WAWebPhoneNumberSharingSettingsAvailability",
      ).__setRef("WAWebPrivacyServiceWebLive"),
      u = e("WAWebPhoneNumberSharingSettingsUI").__setRef(
        "WAWebPrivacyServiceWebLive",
      ),
      c = e("WAWebUpdatePhoneNumberSharingSetting").__setRef(
        "WAWebPrivacyServiceWebLive",
      ),
      d = e("WAWebUpdatePhoneNumberSharingList").__setRef(
        "WAWebPrivacyServiceWebLive",
      ),
      m = o("WAWebPrivacyService").PrivacyService.make(function* () {
        var e = {
          isPhoneNumberSharingSettingsAvailable: function () {
            return o("WebDi.Async").fromPromise(function () {
              return s.load().then(function (e) {
                var t = e.isPhoneNumberSharingSettingsAvailable;
                return t();
              });
            });
          },
          loadPhoneNumberSharingSettings: function () {
            return o("WebDi.Async").fromPromise(function () {
              return u.load().then(function (e) {
                var t = e.loadPhoneNumberSharingSettings;
                return t();
              });
            });
          },
          readPhoneNumberSharingSettingsSnapshot: function () {
            return o("WebDi.Async").fromPromise(function () {
              return u.load().then(function (e) {
                var t = e.readPhoneNumberSharingSettingsSnapshot;
                return t();
              });
            });
          },
          updatePhoneNumberSharingSetting: function (t) {
            return o("WebDi.Async").fromPromise(function () {
              return c.load().then(function (e) {
                var n = e.updatePhoneNumberSharingSetting;
                return n(t);
              });
            });
          },
          readPhoneNumberSharingList: function (t) {
            return o("WebDi.Async").fromPromise(function () {
              return u.load().then(function (e) {
                var n = e.readPhoneNumberSharingList;
                return n(t);
              });
            });
          },
          updatePhoneNumberSharingList: function (t, n, r) {
            return o("WebDi.Async").fromPromise(function () {
              return d.load().then(function (e) {
                var o = e.updatePhoneNumberSharingList;
                return o(t, n, r);
              });
            });
          },
          queryDisallowedLists: function () {
            return o("WebDi.Async").fromPromise(function () {
              return o("WAWebApiPrivacyDisallowedList").queryDisallowedLists();
            });
          },
          updatePrivacySettings: function () {
            return o("WebDi.Async").fromPromise(function () {
              return o("WAWebAccountSyncJob").updatePrivacySettings();
            });
          },
          queryPrivacyDisallowedList: function (t) {
            return o("WebDi.Async").fromPromise(function () {
              return o(
                "WAWebQueryPrivacyDisallowedListUtil",
              ).queryPrivacyDisallowedList(t);
            });
          },
          setPrivacy: function (t) {
            return o("WebDi.Async").fromPromise(function () {
              return o("WAWebSetPrivacyJob").setPrivacy(t);
            });
          },
        };
        return e;
      });
    l.PrivacyServiceWebLive = m;
  },
  98,
);
