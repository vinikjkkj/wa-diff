__d(
  "WAWebMediaThumbnailUtils",
  ["Promise", "WAWebMediaOpaqueData", "nullthrows"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, o) {
      return new (e || (e = n("Promise")))(function (e) {
        var n = new Image();
        (n.setAttribute("crossorigin", "anonymous"),
          (n.onload = function () {
            var t = o.map(function (e) {
              var t = e.height,
                o = e.imageFormat,
                a = e.imageFormatOptions,
                i = e.minHeight,
                l = e.minWidth,
                s = e.width;
              if ((l != null && n.width < l) || (i != null && n.height < i))
                return null;
              var u = document.createElement("canvas"),
                c = r("nullthrows")(u.getContext("2d")),
                d = 0,
                m = 0,
                p,
                _;
              if (n.height > n.width) {
                var f = n.height / n.width;
                ((p = s), (_ = f * s), (m = -(_ - t) / 2));
              } else {
                var g = n.width / n.height;
                ((_ = t), (p = g * t), (d = -(p - s) / 2));
              }
              return (
                (u.width = s),
                (u.height = t),
                c.drawImage(n, d, m, p, _),
                {
                  dataUrl: u
                    .toDataURL(o, a)
                    .replace("data:image/jpeg;base64,", ""),
                  width: u.width,
                  height: u.height,
                }
              );
            });
            e(t);
          }),
          (n.src = t));
      });
    }
    function u(e) {
      return e
        ? e.fullPreviewData
          ? e.fullPreviewData.url()
          : e.preview instanceof r("WAWebMediaOpaqueData")
            ? e.preview.url()
            : null
        : null;
    }
    ((l.getResizedThumbData = s), (l.getHighestQualityThumbnailUrl = u));
  },
  98,
);
