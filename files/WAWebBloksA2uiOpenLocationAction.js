__d(
  "WAWebBloksA2uiOpenLocationAction",
  [
    "WALogger",
    "WAWebExternalLink.react",
    "WAWebGuestCoreConsts",
    "WAWebGuestEventsMapsUtils",
    "WAWebMapUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = "latitude",
      d = "longitude",
      m = "name",
      p = "mode",
      _ = 90,
      f = 180;
    function g(t) {
      var n = h(t);
      if (n == null)
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "A2uiOpenLocation: invalid params",
              ])),
          ),
          !1
        );
      if (!r("gkx")("21477"))
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "A2uiOpenLocation: gate off",
              ])),
          ),
          !1
        );
      var a = b(n);
      return a == null
        ? (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "A2uiOpenLocation: no url for ",
                "",
              ])),
            n.mode,
          ),
          !1)
        : (o("WAWebExternalLink.react").openExternalLink(a), !0);
    }
    function h(e) {
      if (e == null) return null;
      var t = y(e[c], _),
        n = y(e[d], f),
        r = C(e[p]);
      if (t == null || n == null || r == null) return null;
      var o = e[m];
      return {
        lat: t,
        lng: n,
        name: typeof o == "string" && o.trim() !== "" ? o : null,
        mode: r,
      };
    }
    function y(e, t) {
      if (typeof e != "string" || e.trim() === "") return null;
      var n = Number(e);
      return !Number.isFinite(n) || Math.abs(n) > t ? null : n;
    }
    function C(e) {
      return e === "view" ? "view" : e === "directions" ? "directions" : null;
    }
    function b(e) {
      var t = e.lat,
        n = e.lng,
        r = e.mode,
        a = e.name;
      return r === "view"
        ? o("WAWebMapUtils").getMapUrl({ lat: t, lng: n, name: a })
        : r === "directions"
          ? o("WAWebGuestEventsMapsUtils").getEventMapsDirectionsUrl(
              { lat: t, long: n, address: null },
              o("WAWebGuestCoreConsts").GuestMobilePlatform.UNKNOWN,
            )
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  r,
              );
            })();
    }
    l.default = g;
  },
  98,
);
