__d(
  "MAIBATaskIcon",
  [
    "CometPlaceholder.react",
    "deferredLoadComponent",
    "react",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("deferredLoadComponent")(
        r("requireDeferred")(
          "MetaIconsV2CalendarOutline24WGHT500LightIcon.react",
        ).__setRef("MAIBATaskIcon"),
      ),
      c = r("deferredLoadComponent")(
        r("requireDeferred")(
          "MetaBrandPersonCircleFilled16Icon.react",
        ).__setRef("MAIBATaskIcon"),
      );
    function d(e) {
      return s.jsx(r("CometPlaceholder.react"), {
        fallback: null,
        name: "MAIBATaskCalendarIcon",
        children: s.jsx(u, babelHelpers.extends({}, e)),
      });
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (d._isSVG = !0));
    function m(e) {
      return s.jsx(r("CometPlaceholder.react"), {
        fallback: null,
        name: "MAIBATaskPersonIcon",
        children: s.jsx(c, babelHelpers.extends({}, e)),
      });
    }
    ((m.displayName = m.name + " [from " + i.id + "]"), (m._isSVG = !0));
    var p = [d, 16],
      _ = [m, 16];
    ((l.asyncTaskIconToken = p), (l.personIconToken = _));
  },
  98,
);
