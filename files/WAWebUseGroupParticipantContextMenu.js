__d(
  "WAWebUseGroupParticipantContextMenu",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore;
    function u(e, t) {
      var n = e == null ? null : t == null ? void 0 : t.get(e.contactId),
        r = s(
          function (e) {
            return d(t, e);
          },
          function () {
            return m(t, n);
          },
        );
      if (e == null) return null;
      var o = n != null && r === !1,
        a = babelHelpers.extends({}, e);
      return (
        o && (a.menu = e.menuWithoutPromotion),
        {
          key:
            e.contactId.toString() +
            ":" +
            (o ? "without-promotion" : "with-promotion"),
          options: a,
        }
      );
    }
    var c = ["change:isAdmin", "change:isSuperAdmin"];
    function d(e, t) {
      return (
        e == null || e.on(c, t),
        function () {
          e == null || e.off(c, t);
        }
      );
    }
    function m(e, t) {
      return t == null ? null : e == null ? void 0 : e.canPromote(t);
    }
    l.useCurrentParticipantContextMenu = u;
  },
  98,
);
