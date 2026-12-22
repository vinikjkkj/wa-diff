__d(
  "WAWebOpenGroupMuseMemberSpace",
  [
    "WALogger",
    "WAWebDrawerManager",
    "WAWebGroupMuseMemberAccess",
    "WAWebGroupMuseMemberSpaceDrawerLoadable",
    "WAWebHatchSpaceRoute",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react"));
    function c(t) {
      var n = t.groupWid,
        r = t.onFeatureOff,
        a = t.slug,
        i = t.title;
      if (
        o(
          "WAWebGroupMuseMemberAccess",
        ).isGroupMuseMemberAccessOpenWithoutExposure()
      ) {
        var l = o("WAWebHatchSpaceRoute").toHatchSpaceSlug(a);
        if (l == null) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "group-muse-member-space/invalid-slug",
                ])),
            )
            .sendLogs("group-muse-member-space-invalid-slug");
          return;
        }
        o("WAWebDrawerManager").DrawerManager.openDrawerRight(
          u.jsx(
            o("WAWebGroupMuseMemberSpaceDrawerLoadable")
              .WAWebGroupMuseMemberSpaceDrawerLoadable,
            {
              groupWid: n,
              onBack: o("WAWebDrawerManager").closeDrawerRight,
              onClose: o("WAWebDrawerManager").closeDrawerRight,
              onFeatureOff: r,
              slug: l,
              title: i != null ? i : "",
            },
          ),
        );
      }
    }
    l.openGroupMuseMemberSpace = c;
  },
  98,
);
