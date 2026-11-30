__d(
  "ShutterstockImage",
  ["invariant", "immutable"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (function (e) {
      function t(t) {
        return (
          Object.prototype.hasOwnProperty.call(t, "id") &&
            ((typeof t.id == "string" && t.id.startsWith("ssimg_")) ||
              s(0, 3331, t.id)),
          Object.prototype.hasOwnProperty.call(t, "preview_url") &&
            (typeof t.preview_url == "string" || s(0, 3332, t.preview_url)),
          e.call(this, t) || this
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(
      r("immutable").Record({
        id: null,
        preview: null,
        preview_url: null,
        thumbnail: null,
      }),
    );
    l.default = e;
  },
  98,
);
