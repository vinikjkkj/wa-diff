__d(
  "AdsUEditorPreflightRecommendationHubAUOSContent",
  ["fbt", "gkx", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = function () {
        var e = u.jsx("a", {
          href: "https://www.facebook.com/business/help/1425675048826047",
          target: "_blank",
          children: s._(/*BTDS*/ ""),
        });
        return r("gkx")("13496")
          ? s._(/*BTDS*/ "", [
              s._param("learn more", e),
              s._implicitParam(
                "=m2",
                u.jsx("strong", { children: s._(/*BTDS*/ "") }),
              ),
            ])
          : s._(/*BTDS*/ "", [
              s._param("learn more", e),
              s._implicitParam(
                "=m1",
                u.jsx("strong", { children: s._(/*BTDS*/ "") }),
              ),
            ]);
      },
      d = function (t) {
        return t == null || t === 0
          ? c()
          : r("gkx")("13496")
            ? s._(/*BTDS*/ "", [s._plural(t, "number")])
            : s._(/*BTDS*/ "", [s._plural(t, "number")]);
      },
      m = function () {
        return r("gkx")("18626");
      },
      p = function (t) {
        var e = s._(/*BTDS*/ "");
        if (t == null) return m() ? e : _;
        var n = s._(/*BTDS*/ "", [s._param("numAdObjectsString", t)]),
          r = s._(/*BTDS*/ "", [s._param("numAdObjectsString", t)]);
        return m() ? n : r;
      },
      _ = s._(/*BTDS*/ "");
    ((l.getAdvantagePlusPlacementAUOSLongDescriptionText = c),
      (l.getAdvantagePlusPlacementAUOSLongDescriptionTextWithNumAdObjects = d),
      (l.shouldUseValueProvenGuidanceContent = m),
      (l.getAdvantagePlusPlacementAUOSShortDescriptionTextWithNumAdObjectsString =
        p),
      (l.ADVANTAGE_PLUS_PLACEMENT_AU_OS_SHORT_DESCRIPTION_TEXT = _));
  },
  226,
);
