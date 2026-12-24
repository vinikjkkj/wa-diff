__d(
  "WAWebMapUtils",
  ["WAWebAssetLoaderDpiChangeDispatch", "WAWebL10N", "WAWebURLUtils"],
  function (t, n, r, o, a, i, l) {
    var e = 17,
      s = 15,
      u = 36,
      c = 6378137,
      d = "0x4285F433",
      m = "0x4285F488",
      p = 1,
      _ = "maps.googleapis.com",
      f = "https://" + _ + "/maps/api/staticmap",
      g = "https://maps.google.com/maps/search",
      h = "https://maps.google.com/maps",
      y = [
        "style=element:geometry%7Ccolor:0x212121",
        "style=element:labels.icon%7Cvisibility:off",
        "style=element:labels.text.fill%7Ccolor:0x757575",
        "style=element:labels.text.stroke%7Ccolor:0x212121",
        "style=feature:administrative%7Celement:geometry%7Ccolor:0x757575",
        "style=feature:administrative.country%7Celement:labels.text.fill%7Ccolor:0x9e9e9e",
        "style=feature:administrative.land_parcel%7Cvisibility:off",
        "style=feature:administrative.locality%7Celement:labels.text.fill%7Ccolor:0xbdbdbd",
        "style=feature:poi%7Celement:labels.text.fill%7Ccolor:0x757575",
        "style=feature:poi.park%7Celement:geometry%7Ccolor:0x181818",
        "style=feature:poi.park%7Celement:labels.text.fill%7Ccolor:0x616161",
        "style=feature:poi.park%7Celement:labels.text.stroke%7Ccolor:0x1b1b1b",
        "style=feature:road%7Celement:geometry.fill%7Ccolor:0x2c2c2c",
        "style=feature:road%7Celement:labels.text.fill%7Ccolor:0x8a8a8a",
        "style=feature:road.arterial%7Celement:geometry%7Ccolor:0x373737",
        "style=feature:road.highway%7Celement:geometry%7Ccolor:0x3c3c3c",
        "style=feature:road.highway.controlled_access%7Celement:geometry%7Ccolor:0x4e4e4e",
        "style=feature:road.local%7Celement:labels.text.fill%7Ccolor:0x616161",
        "style=feature:transit%7Celement:labels.text.fill%7Ccolor:0x757575",
        "style=feature:water%7Celement:geometry%7Ccolor:0x000000",
        "style=feature:water%7Celement:labels.text.fill%7Ccolor:0x3d3d3d",
      ].join("&"),
      C = 50,
      b = 256,
      v = 85.05112878,
      S = 6;
    function R(e) {
      for (
        var t = e.lat,
          n = e.lng,
          r = e.numPoints,
          o = e.radiusMeters,
          a = [],
          i = (t * Math.PI) / 180,
          l = 0;
        l <= r;
        l++
      ) {
        var s = (2 * Math.PI * l) / r,
          u = (o * Math.cos(s)) / c,
          d = (o * Math.sin(s)) / (c * Math.cos(i));
        a.push([t + (u * 180) / Math.PI, n + (d * 180) / Math.PI]);
      }
      return a;
    }
    function L(e) {
      var t = "",
        n = 0,
        r = 0;
      for (var o of e) {
        var a = o[0],
          i = o[1],
          l = Math.round(a * 1e5),
          s = Math.round(i * 1e5);
        ((t += E(l - n)), (t += E(s - r)), (n = l), (r = s));
      }
      return t;
    }
    function E(e) {
      for (var t = e < 0 ? -e * 2 - 1 : e * 2, n = ""; t >= 32; )
        ((n += String.fromCharCode((t % 32) + 32 + 63)),
          (t = Math.floor(t / 32)));
      return ((n += String.fromCharCode(t + 63)), n);
    }
    function k(e) {
      var t = e.lat,
        n = e.mapHeight,
        r = e.mapWidth,
        o = e.radiusMeters,
        a = (2 * Math.PI * c) / 256,
        i = Math.cos((t * Math.PI) / 180),
        l = Math.min(r, n),
        u = Math.floor(Math.log2((l * a * i) / (2.5 * o)));
      return Math.max(1, Math.min(u, s));
    }
    function I(t) {
      var n = t.lat,
        o = t.lng,
        a = t.name,
        i = r("WAWebL10N").getNormalizedLocale();
      return a != null && a !== ""
        ? g +
            "/" +
            encodeURIComponent(a) +
            "/@" +
            n +
            "," +
            o +
            "," +
            e +
            "z?hl=" +
            i
        : r("WAWebURLUtils").build(h, { q: n + "," + o, z: e, hl: i });
    }
    function T(e) {
      var t = e.height,
        n = e.isDarkTheme,
        o = e.lat,
        a = e.lng,
        i = e.radiusMeters,
        l = e.showMarker,
        c = e.width,
        _ = e.zoom,
        f = t + C,
        g =
          r("WAWebAssetLoaderDpiChangeDispatch").currentRes ===
          r("WAWebAssetLoaderDpiChangeDispatch").RES.HIGH
            ? 2
            : 1,
        h = r("WAWebL10N").getNormalizedLocale(),
        y = o + ", " + a,
        b = "color:red|" + y,
        v = c + "x" + f,
        S;
      _ != null
        ? (S = _)
        : i != null && i > 0
          ? (S = k({ lat: o, mapHeight: f, mapWidth: c, radiusMeters: i }))
          : (S = s);
      var E = { zoom: S.toString(), size: v, scale: g.toString(), language: h };
      ((E.key = r("WAWebURLUtils").GSM_API_KEY),
        l ? (E.markers = b) : (E.center = y));
      var I = W(E, n);
      if (i != null && i > 0) {
        var T = R({ lat: o, lng: a, numPoints: u, radiusMeters: i }),
          D = L(T),
          x = "fillcolor:" + d + "|color:" + m + ("|weight:" + p + "|enc:" + D);
        I += "&path=" + encodeURIComponent(x);
      }
      return I;
    }
    function D(e, t) {
      var n = t.height,
        r = t.insets,
        o = t.width;
      if (e.length === 0) return null;
      for (
        var a = e.map(function (e) {
            var t = e.lng;
            return N(t);
          }),
          i = e.map(function (e) {
            var t = e.lat;
            return M(t);
          }),
          l = o - r.left - r.right,
          u = n - r.top - r.bottom,
          c = Math.max.apply(Math, a) - Math.min.apply(Math, a),
          d = Math.max.apply(Math, i) - Math.min.apply(Math, i),
          m = s;
        c * Math.pow(2, m) > l || d * Math.pow(2, m) > u;
      ) {
        if (m === 0) return null;
        m--;
      }
      var p = Math.pow(2, m),
        _ =
          ((Math.max.apply(Math, a) + Math.min.apply(Math, a)) / 2) * p -
          (r.left - r.right) / 2,
        f =
          ((Math.max.apply(Math, i) + Math.min.apply(Math, i)) / 2) * p -
          (r.top - r.bottom) / 2;
      return {
        center: { lat: B(w(F(f / p))), lng: B(A(_ / p)) },
        height: n,
        width: o,
        zoom: m,
      };
    }
    function x(e, t) {
      var n = t.center,
        r = t.height,
        o = t.width,
        a = t.zoom,
        i = Math.pow(2, a);
      return {
        x: o / 2 + (N(e.lng) - N(n.lng)) * i,
        y: r / 2 + (M(e.lat) - M(n.lat)) * i,
      };
    }
    function $(e) {
      var t = e.isDarkTheme,
        n = e.viewport,
        o = n.center,
        a = n.height,
        i = n.width,
        l = n.zoom,
        s =
          r("WAWebAssetLoaderDpiChangeDispatch").currentRes ===
          r("WAWebAssetLoaderDpiChangeDispatch").RES.HIGH
            ? 2
            : 1;
      return W(
        {
          center: O(o),
          zoom: l.toString(),
          size: i + "x" + a,
          scale: s.toString(),
          language: r("WAWebL10N").getNormalizedLocale(),
          key: r("WAWebURLUtils").GSM_API_KEY,
        },
        t,
      );
    }
    function P(e) {
      var t = e.center,
        n = e.zoom;
      return r("WAWebURLUtils").build(h, {
        ll: O(t),
        z: n,
        hl: r("WAWebL10N").getNormalizedLocale(),
      });
    }
    function N(e) {
      return ((e + 180) / 360) * b;
    }
    function M(e) {
      var t = Math.sin((w(e) * Math.PI) / 180);
      return (0.5 - Math.log((1 + t) / (1 - t)) / (4 * Math.PI)) * b;
    }
    function w(e) {
      return Math.max(-v, Math.min(v, e));
    }
    function A(e) {
      return (e / b) * 360 - 180;
    }
    function F(e) {
      var t = Math.PI - (2 * Math.PI * e) / b;
      return (Math.atan(Math.sinh(t)) * 180) / Math.PI;
    }
    function O(e) {
      var t = e.lat,
        n = e.lng;
      return t.toFixed(S) + "," + n.toFixed(S);
    }
    function B(e) {
      return Number(e.toFixed(S)) || 0;
    }
    function W(e, t) {
      var n = r("WAWebURLUtils").build(f, e);
      return t ? n + "&" + y : n;
    }
    ((l.getMapUrl = I),
      (l.getMapImgSrcUrl = T),
      (l.fitMapToPoints = D),
      (l.projectToMap = x),
      (l.getViewportMapImgSrcUrl = $),
      (l.getViewportMapUrl = P));
  },
  98,
);
