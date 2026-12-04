__d(
  "WAWebMobilePlatforms",
  [
    "WALogger",
    "WAWebEnvironment",
    "WAWebMobilePlatformPersistence",
    "WAWebWorkAccount",
    "cr:24068",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = {
        ANDROID: "android",
        IPAD: "ipad",
        IPHONE: "iphone",
        SMBA: "smba",
        SMBI: "smbi",
      },
      c;
    function d() {
      return r("WAWebEnvironment").isGuest ? null : c;
    }
    function m() {
      var t = d();
      return (
        t == null &&
          o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Failed to get primary platform",
              ])),
          ),
        t
      );
    }
    async function p(e, t) {
      (t === void 0 && (t = !0),
        o("WAWebWorkAccount").setWorkAccount(
          (n("cr:24068") == null ? void 0 : n("cr:24068").isWorkPlatform(e)) ===
            !0,
        ),
        t &&
          (await o("WAWebMobilePlatformPersistence").setLastMobilePlatform(e)),
        (c = e),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "Successfully writes platform to UserPrefs, platform: ",
              "",
            ])),
          e,
        ));
    }
    function _() {
      return (
        d() != null &&
        !f() &&
        !o("WAWebWorkAccount").isWorkAccount() &&
        (g() || h())
      );
    }
    function f() {
      return c === u.SMBA || c === u.SMBI;
    }
    function g() {
      return (
        c === u.ANDROID ||
        c === u.SMBA ||
        (n("cr:24068") == null
          ? void 0
          : n("cr:24068").isAndroidPlatform(c)) === !0
      );
    }
    function h() {
      return (
        c === u.IPHONE ||
        c === u.IPAD ||
        c === u.SMBI ||
        (n("cr:24068") == null ? void 0 : n("cr:24068").isIOSPlatform(c)) === !0
      );
    }
    ((l.PLATFORMS = u),
      (l.getMaybeMobilePlatform = d),
      (l.getMobilePlatform = m),
      (l.setMobilePlatform = p),
      (l.isConsumerPrimary = _),
      (l.isSMB = f),
      (l.isAndroidPrimary = g),
      (l.isIOSPrimary = h));
  },
  98,
);
