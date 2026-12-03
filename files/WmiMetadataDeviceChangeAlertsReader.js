__d(
  "WmiMetadataDeviceChangeAlertsReader",
  ["MAWDbDeviceChangeAlerts", "WAGlobals", "WATimeUtils", "WmiMetadataDb"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("WATimeUtils").pastUnixTime(30 * o("WATimeUtils").DAY_SECONDS);
    async function s(t) {
      var n = t.after,
        r = t.isArchived,
        a = r === void 0 ? !1 : r,
        i = t.limit,
        l = i === void 0 ? 20 : i,
        s = o("WAGlobals").getMyDeviceJid(),
        u = await o("WmiMetadataDb")
          .getMetadataDb()
          .runInTransaction(
            ["deviceChangeAlerts"],
            "readonly",
            function (t) {
              return t.stores.deviceChangeAlerts.readAll({
                filter: function (r) {
                  return (
                    r.isArchived === a &&
                    r.ts >= e &&
                    (n == null || r.deviceChangeAlertsId > n)
                  );
                },
                limit: l,
                order: "desc",
              });
            },
            "WmiMetadataGetDeviceChangeAlertsByOptions",
          );
      return u.map(function (e) {
        return babelHelpers.extends({}, e, {
          deviceChangeAlertsId: o(
            "MAWDbDeviceChangeAlerts",
          ).unsafeCoerceToDeviceChangeAlertsID(e.deviceChangeAlertsId),
          isCurrentDevice: s === e.deviceJid,
        });
      });
    }
    async function u() {
      var e = await o("WmiMetadataDb")
        .getMetadataDb()
        .runInTransaction(
          ["deviceChangeAlerts"],
          "readonly",
          function (e) {
            return e.stores.deviceChangeAlerts.readKeys({
              filter: function (t) {
                return t.isArchived === !1;
              },
            });
          },
          "WmiMetadataGetUnArchivedDeviceChangeAlertsCount",
        );
      return e.length;
    }
    ((l.getDeviceChangeAlertsByOptionsFromMetadataDb = s),
      (l.getUnArchivedDeviceChangeAlertsCountFromMetadataDb = u));
  },
  98,
);
