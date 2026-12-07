__d(
  "WAWebVoipWebCodecsCapabilityCache",
  ["WALogger", "WATimeUtils", "WAWebUserPrefsVoip", "cr:27644", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 2,
      c = 2,
      d = 86400;
    function m(e) {
      var t,
        n = (t = _()) == null ? void 0 : t[e];
      return n == null || (!n.ok && g(n)) ? null : n.ok;
    }
    function p(t, a) {
      var i;
      if (
        (n("cr:27644") == null
          ? void 0
          : n("cr:27644").hasWebCodecsFaults()) === !0
      ) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: WebCodecs faults are injected, not storing the ",
              " capability",
            ])),
          t,
        );
        return;
      }
      var l = (i = _()) != null ? i : f(),
        u = { ok: a, at: o("WATimeUtils").unixTime() };
      try {
        o("WAWebUserPrefsVoip").setWebCodecsCapabilityRecord(
          t === "dec"
            ? babelHelpers.extends({}, l, { dec: u })
            : t === "enc_cam"
              ? babelHelpers.extends({}, l, { enc_cam: u })
              : t === "enc_ss"
                ? babelHelpers.extends({}, l, { enc_ss: u })
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t,
                    );
                  })(),
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: storing the WebCodecs ",
                " capability failed",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function _() {
      var e = o("WAWebUserPrefsVoip").getWebCodecsCapabilityRecord();
      return e == null ||
        e.v !== u ||
        e.probe !== c ||
        e.ua !== navigator.userAgent
        ? null
        : e;
    }
    function f() {
      return {
        v: u,
        probe: c,
        ua: navigator.userAgent,
        dec: null,
        enc_cam: null,
        enc_ss: null,
      };
    }
    function g(e) {
      var t = e.at,
        n = o("WATimeUtils").unixTime() - t;
      return n < 0 || n >= d;
    }
    ((l.WEBCODECS_CAPABILITY_PROBE_VERSION = c),
      (l.readCachedWebCodecsCapability = m),
      (l.recordWebCodecsCapability = p));
  },
  98,
);
