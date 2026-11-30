__d(
  "adsCampaignOfflineCustomConversion",
  ["AdsCampaignRecordAccessors", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return function (t) {
        var n,
          o =
            (n = t.promoted_object) == null ||
            (n = n.omnichannel_object) == null ||
            (n = n.offline) == null
              ? void 0
              : n.get(0);
        return o == null
          ? t
          : r(
              "AdsCampaignRecordAccessors",
            ).promoted_object.omnichannel_object.offline.set(
              r("immutable").List([o.set("custom_conversion_id", e)]),
              t,
            );
      };
    }
    function s(e) {
      var t,
        n =
          (t = e.promoted_object) == null ||
          (t = t.omnichannel_object) == null ||
          (t = t.offline) == null
            ? void 0
            : t.get(0);
      return n == null
        ? e
        : r(
            "AdsCampaignRecordAccessors",
          ).promoted_object.omnichannel_object.offline.set(
            r("immutable").List([n.delete("custom_conversion_id")]),
            e,
          );
    }
    ((l.setOfflineCustomConversionID = e),
      (l.deleteOfflineCustomConversionID = s));
  },
  98,
);
