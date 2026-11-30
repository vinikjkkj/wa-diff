__d(
  "AdsReservationPredictionObjectStorySpecReducerPlugin",
  ["AdsInstagramUserIdMigrationUtils", "first", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["campaignIDs", "destinationID", "instagramDestinationID"],
      s = {
        reduce: function (n, a) {
          var t,
            i,
            l,
            s = a.campaignIDs,
            u = a.destinationID,
            c = a.instagramDestinationID,
            d = c === void 0 ? null : c,
            m = babelHelpers.objectWithoutPropertiesLoose(a, e),
            p =
              (t = m.instagramDestinationIDV2) != null
                ? t
                : r("gkx")("9636")
                  ? m.instagramUserID
                  : void 0,
            _ = r("first")(s);
          if (_ == null) return n;
          var f = u == null && (d != null || p != null),
            g = (i = n.get(_)) == null ? void 0 : i.page_id,
            h = r("gkx")("9636"),
            y = h
              ? o("AdsInstagramUserIdMigrationUtils").parseIGIDV2(
                  o(
                    "AdsInstagramUserIdMigrationUtils",
                  ).convertIGIDV2FromStrongTypeToString(p),
                )
              : p,
            C = h
              ? null
              : (l = n.get(_)) == null
                ? void 0
                : l.instagram_user_id;
          return f && g != null
            ? n.set(_, {
                page_id: g,
                instagram_actor_id: d,
                instagram_user_id: y != null ? y : C,
              })
            : u != null
              ? n.set(_, {
                  page_id: u,
                  instagram_actor_id: d,
                  instagram_user_id: y != null ? y : null,
                })
              : n;
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
