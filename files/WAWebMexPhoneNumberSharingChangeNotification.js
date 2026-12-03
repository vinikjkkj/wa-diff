__d(
  "WAWebMexPhoneNumberSharingChangeNotification",
  [
    "WAWebMexPhoneNumberSharingChangeNotificationQuery.graphql",
    "WAWebMexPhoneNumberSharingChangeNotificationSideSubQuery.graphql",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    (e !== void 0 ||
      (e = n("WAWebMexPhoneNumberSharingChangeNotificationQuery.graphql")),
      s !== void 0 ||
        (s = n(
          "WAWebMexPhoneNumberSharingChangeNotificationSideSubQuery.graphql",
        )));
    function u(e) {
      var t = e.xwa2_notify_phone_number_sharing_change;
      return t == null
        ? null
        : o("WAWebWidFactory").createUserLidOrThrow(t.lid_jid);
    }
    function c(e) {
      var t = e.xwa2_notify_phone_number_sharing_change_side_sub;
      if (t == null) return null;
      if (t.hash == null || t.hash === "")
        throw r("err")(
          "PhoneNumberSharingChangeNotificationSideSub without a hash",
        );
      return t.hash;
    }
    ((l.parsePhoneNumberSharingChangeNotification = u),
      (l.parsePhoneNumberSharingChangeSideSubNotification = c));
  },
  98,
);
