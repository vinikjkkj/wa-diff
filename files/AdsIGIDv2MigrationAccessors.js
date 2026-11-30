__d(
  "AdsIGIDv2MigrationAccessors",
  ["AdsInstagramUserIdMigrationUtils", "gkx", "ifRequired"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        actorID: ["creative", "instagram_actor_id"],
        userID: ["creative", "instagram_user_id"],
      },
      s = {
        actorID: ["creative", "object_story_spec", "instagram_actor_id"],
        userID: ["creative", "object_story_spec", "instagram_user_id"],
      };
    function u() {
      return r("ifRequired")("AdsInstagramUserIdMigrationLogger", function (e) {
        return e;
      });
    }
    function c(e, t, n, o) {
      var a = o.setIn(e.actorID, t);
      return (r("gkx")("9636") && (a = a.setIn(e.userID, n)), a);
    }
    function d(e, t) {
      var n = t.deleteIn(e.actorID);
      return (r("gkx")("9636") && (n = n.deleteIn(e.userID)), n);
    }
    function m(t, n, r) {
      var a;
      return (
        (a = u()) == null ||
          a.logIGIDWriteParity({
            fieldPath: "creative",
            igidV1: t,
            igidV2: o(
              "AdsInstagramUserIdMigrationUtils",
            ).convertIGIDV2FromStrongTypeToString(n),
            previousIGIDV2: o(
              "AdsInstagramUserIdMigrationUtils",
            ).convertIGIDV2FromStrongTypeToString(
              r == null ? void 0 : r.getIn(e.userID),
            ),
          }),
        r === void 0
          ? function (r) {
              return c(e, t, n, r);
            }
          : c(e, t, n, r)
      );
    }
    function p(e, t, n) {
      var r;
      return (
        (r = u()) == null ||
          r.logIGIDWriteParity({
            fieldPath: "creative.object_story_spec",
            igidV1: e,
            igidV2: o(
              "AdsInstagramUserIdMigrationUtils",
            ).convertIGIDV2FromStrongTypeToString(t),
            previousIGIDV2: o(
              "AdsInstagramUserIdMigrationUtils",
            ).convertIGIDV2FromStrongTypeToString(
              n == null ? void 0 : n.getIn(s.userID),
            ),
          }),
        n === void 0
          ? function (n) {
              return c(s, e, t, n);
            }
          : c(s, e, t, n)
      );
    }
    var _ = {
      creative: {
        instagram_user_id: {
          get: function (n) {
            return n.getIn(e.actorID);
          },
          set: m,
          delete: function (n) {
            return d(e, n);
          },
        },
        object_story_spec: {
          instagram_user_id: {
            set: p,
            delete: function (t) {
              return d(s, t);
            },
          },
        },
      },
    };
    l.IGIDV2MigrationAccessors = _;
  },
  98,
);
