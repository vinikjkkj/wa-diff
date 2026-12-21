__d(
  "WAWebHdDownloadNux",
  [
    "$InternalEnum",
    "WAWebMediaAutoDownloadQuality.flow",
    "WAWebMediaGatingUtils",
    "WAWebNux",
    "WAWebUserPrefsNuxPreferences",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({ DownloadsSinceNux: "WAHdDownloadsSinceNux" }),
      s = 2,
      u = !1;
    function c() {
      if (u || !p()) return !1;
      var t = f(),
        n = t >= s;
      return (
        r("WAWebUserPrefsStore").setUser(e.DownloadsSinceNux, n ? 0 : t + 1),
        (u = n),
        n
      );
    }
    function d() {
      u = !0;
    }
    function m() {
      u = !1;
    }
    function p() {
      return (
        o("WAWebUserPrefsNuxPreferences").shouldShowNUX(
          o("WAWebNux").NUX.HD_DOWNLOAD_AUTO_QUALITY,
        ) &&
        o(
          "WAWebMediaGatingUtils",
        ).resolveEffectiveAutoDownloadMediaQuality() ===
          o("WAWebMediaAutoDownloadQuality.flow").MediaAutoDownloadQuality
            .STANDARD &&
        o("WAWebMediaGatingUtils").isHdDownloadNuxEnabled()
      );
    }
    function _() {
      var e, t;
      o("WAWebUserPrefsNuxPreferences").setNUX(
        o("WAWebNux").NUX.HD_DOWNLOAD_AUTO_QUALITY,
        {
          views:
            ((e =
              (t = o("WAWebUserPrefsNuxPreferences").getNUX(
                o("WAWebNux").NUX.HD_DOWNLOAD_AUTO_QUALITY,
              )) == null
                ? void 0
                : t.views) != null
              ? e
              : 0) + 1,
        },
      );
    }
    function f() {
      var t = r("WAWebUserPrefsStore").getUser(e.DownloadsSinceNux);
      return typeof t == "number" ? t : 0;
    }
    ((l.HdDownloadNuxUserPrefs = e),
      (l.recordManualHdDownload = c),
      (l.reserveHdDownloadNux = d),
      (l.releaseHdDownloadNux = m),
      (l.isHdDownloadNuxEligible = p),
      (l.recordHdDownloadNuxShown = _));
  },
  98,
);
