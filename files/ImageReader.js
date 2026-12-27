__d(
  "ImageReader",
  [
    "DOM",
    "Event",
    "ImageExif",
    "ImageUtils",
    "Promise",
    "XmpHelper",
    "applyExifOrientationToCanvas",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t, n, a, i, l, s, u) {
      var c = new Image(),
        d = function () {
          t(null, 0, 0);
        };
      (r("Event").listen(c, {
        load: function () {
          if (l) {
            t(e, c.width, c.height);
            return;
          }
          var m = a || c.width,
            p = i || c.height,
            _ = c.width,
            f = c.height,
            g = !1;
          if (_ > m || f > p) {
            var h = Math.max(_ / m, f / p);
            ((_ = (_ / h) << 0), (f = (f / h) << 0), (g = !0));
          }
          var y = r("DOM").create("canvas", {
              css: "background-color: transparent;",
              width: _,
              height: f,
            }),
            C = y.getContext("2d");
          o("ImageUtils").checkIfBrowserExifAutoRotationEnabled(function (a) {
            var i = !1;
            if (!a && s && s > 0) {
              if (C == null) {
                d();
                return;
              }
              var l = C;
              (r("applyExifOrientationToCanvas")(y, l, s, {
                width: y.width,
                height: y.height,
              }),
                (i = !0));
            }
            var m = e;
            if (!r("gkx")("3380") || i || g) {
              if (C == null) {
                d();
                return;
              }
              var p = C;
              p.drawImage(c, 0, 0, c.width, c.height, 0, 0, _, f);
              try {
                n === "image/png"
                  ? (m = y.toDataURL("image/png"))
                  : (m = y.toDataURL("image/jpeg"));
              } catch (n) {
                t(e, c.width, c.height);
              }
            }
            try {
              u
                ? o("XmpHelper").insertXmp(m, u, function (e) {
                    t(e || m, c.width, c.height);
                  })
                : t(m, c.width, c.height);
            } catch (e) {
              t(m, c.width, c.height);
            }
          });
        },
        error: d,
        abort: d,
      }),
        (c.src = e));
    }
    function u(e, n, r, a, i) {
      o("ImageExif").readFromFile(e, function (o) {
        var l = o.Orientation,
          u = new t.FileReader();
        ((u.onloadend = function () {
          c(e, u.result, function (t) {
            s(u.result, n, e.type, r, a, i, l, t);
          });
        }),
          u.readAsDataURL(e));
      });
    }
    function c(e, t, n) {
      o("XmpHelper").readFromFile(e, function (e) {
        n(e != null ? e : d(t));
      });
    }
    function d(e) {
      try {
        var t = e.indexOf(",");
        return t !== -1
          ? o("XmpHelper").getXmp(atob(e.substring(t + 1)))
          : null;
      } catch (e) {
        return null;
      }
    }
    function m(t, r, o, a) {
      return new (e || (e = n("Promise")))(function (e) {
        u(
          t,
          function (t) {
            return e(t);
          },
          r,
          o,
          a,
        );
      });
    }
    ((l.read = u), (l.promiseRead = m));
  },
  98,
);
