__d(
  "WAWebGroupMuseMemberSpaceCardOpen",
  [
    "WAWebHatchSpaceRoute",
    "WAWebOpenGroupMuseMemberScreen",
    "WAWebOpenHatchSpace",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        r,
        a = o("WAWebHatchSpaceRoute").toHatchSpaceSlug(
          (n = (r = e.slug) == null ? void 0 : r.trim()) != null ? n : "",
        );
      if (a == null || !s(e)) {
        o("WAWebOpenHatchSpace").openHatchSpace(
          { kind: "unavailable" },
          "chat",
        );
        return;
      }
      o("WAWebOpenGroupMuseMemberScreen").openGroupMuseMemberScreen(
        babelHelpers.extends({}, t, {
          kind: "space",
          slug: a,
          title: e.displayName,
        }),
      );
    }
    function s(e) {
      var t = e.artifactRef,
        n = e.canOpen,
        r = e.source,
        o = e.status,
        a = t;
      return (
        r === "LOCAL" &&
        o === "READY" &&
        n === !0 &&
        a != null &&
        a.trim() !== ""
      );
    }
    l.openGroupMuseMemberSpaceCard = e;
  },
  98,
);
