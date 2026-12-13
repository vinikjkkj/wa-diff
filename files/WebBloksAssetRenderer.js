__d(
  "WebBloksAssetRenderer",
  [
    "CometVisualCompletionAttributes",
    "URI",
    "WebBloksStyle",
    "coerceImageishSprited",
    "coerceImageishURL",
    "getImageSourceURLFromImageish",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react"));
    function c(t) {
      return t instanceof (e || (e = r("URI"))) ? t.toString() : t;
    }
    function d(e) {
      var t = e.alt,
        n = e.className,
        a = e.height,
        i = e.ref,
        l = e.src,
        s = e.style,
        d = e.width,
        m = o("WebBloksStyle").classNames(n, "img"),
        p = c(l);
      if (p == null)
        return u.jsx("img", {
          alt: t,
          className: m,
          height: a,
          style: s,
          width: d,
        });
      var _ = r("coerceImageishSprited")(p),
        f =
          _ && t != null && String(t) !== ""
            ? u.jsx("u", { children: t })
            : null;
      if (typeof p == "string")
        return u.jsx("img", {
          alt: t,
          className: m,
          height: a,
          src: p,
          style: s,
          width: d,
        });
      if (_)
        return u.jsx(
          "i",
          babelHelpers.extends(
            { alt: t, height: a, width: d },
            r("CometVisualCompletionAttributes").CSS_IMG,
            {
              className: o("WebBloksStyle").classNames(
                m,
                _.type === "css" ? _.className : void 0,
              ),
              ref: i,
              style:
                _.type === "cssless" ? babelHelpers.extends({}, s, _.style) : s,
              children: f,
            },
          ),
        );
      var g = r("getImageSourceURLFromImageish")(p),
        h = r("coerceImageishURL")(p);
      return d === void 0 && a === void 0 && h
        ? u.jsx("img", {
            alt: t,
            className: m,
            height: h.height,
            src: g,
            ref: i,
            style: s,
            width: h.width,
          })
        : u.jsx("img", {
            alt: t,
            className: m,
            height: a,
            ref: i,
            src: g,
            style: s,
            width: d,
          });
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (l.default = d));
  },
  98,
);
