__d(
  "WAWebMexPhoneNumberSharingChangeNotificationHandler",
  [
    "WAWebApiContact",
    "WAWebApiContactUsernameFields",
    "WAWebLearnedPnAPI",
    "WAWebMexPhoneNumberSharingChangeNotification",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = o(
        "WAWebMexPhoneNumberSharingChangeNotification",
      ).parsePhoneNumberSharingChangeNotification(e);
      t != null && (await o("WAWebLearnedPnAPI").forceFetchLearnedPnState(t));
    }
    async function s(e) {
      var t = o(
        "WAWebMexPhoneNumberSharingChangeNotification",
      ).parsePhoneNumberSharingChangeSideSubNotification(e);
      if (t != null) {
        var n = (await o("WAWebApiContact").getLidContactRecordsByHash(t))
          .filter(function (e) {
            return (
              e.isAddressBookContact !== 1 &&
              o("WAWebApiContactUsernameFields").hasActiveUsername(e)
            );
          })
          .map(function (e) {
            return o("WAWebWidFactory").createUserLidOrThrow(e.id);
          });
        await Promise.all(
          n.map(function (e) {
            return o("WAWebLearnedPnAPI").forceFetchLearnedPnState(e);
          }),
        );
      }
    }
    ((l.mexHandlePhoneNumberSharingChange = e),
      (l.mexHandlePhoneNumberSharingChangeSideSub = s));
  },
  98,
);
