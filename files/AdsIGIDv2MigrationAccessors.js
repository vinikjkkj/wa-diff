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
      var a,
        i = o("AdsInstagramUserIdMigrationUtils").dropBlankIGIDV2(n);
      return (
        (a = u()) == null ||
          a.logIGIDWriteParity({
            fieldPath: "creative",
            igidV1: t,
            igidV2: o(
              "AdsInstagramUserIdMigrationUtils",
            ).convertIGIDV2FromStrongTypeToString(i),
            previousIGIDV2: o(
              "AdsInstagramUserIdMigrationUtils",
            ).convertIGIDV2FromStrongTypeToString(
              o("AdsInstagramUserIdMigrationUtils").dropBlankIGIDV2(
                r == null ? void 0 : r.getIn(e.userID),
              ),
            ),
          }),
        r === void 0
          ? function (n) {
              return c(e, t, i, n);
            }
          : c(e, t, i, r)
      );
    }
    function p(e, t, n) {
      var r,
        a = o("AdsInstagramUserIdMigrationUtils").dropBlankIGIDV2(t);
      return (
        (r = u()) == null ||
          r.logIGIDWriteParity({
            fieldPath: "creative.object_story_spec",
            igidV1: e,
            igidV2: o(
              "AdsInstagramUserIdMigrationUtils",
            ).convertIGIDV2FromStrongTypeToString(a),
            previousIGIDV2: o(
              "AdsInstagramUserIdMigrationUtils",
            ).convertIGIDV2FromStrongTypeToString(
              o("AdsInstagramUserIdMigrationUtils").dropBlankIGIDV2(
                n == null ? void 0 : n.getIn(s.userID),
              ),
            ),
          }),
        n === void 0
          ? function (t) {
              return c(s, e, a, t);
            }
          : c(s, e, a, n)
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
