__d(
  "WAWebUpdaterUpdatePoll",
  [
    "$InternalEnum",
    "WALogger",
    "WATimeUtils",
    "WAWebBuildConstants",
    "WAWebCurrentUser",
    "WAWebEnvironment",
    "WAWebLazyPoll",
    "WAWebNetworkStatus",
    "WAWebPonyfillsFetch",
    "WAWebUpdater",
    "cr:27423",
    "cr:37159",
    "err",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = o("WAWebBuildConstants").DYN_ORIGIN + "spin",
      _ = 1800,
      f = 3600,
      g = _ * 0.1,
      h = Date.now(),
      y = o("WATimeUtils").DAY_MILLISECONDS * 3,
      C = o("WATimeUtils").DAY_MILLISECONDS * 30,
      b = !0,
      v = 0,
      S = n("$InternalEnum").Mirrored(["SOFT_REFRESH", "HARD_REFRESH"]),
      R = 6e4,
      L = new (r("WAWebLazyPoll"))({
        name: "updater",
        interval: _,
        restingInterval: f,
        randomIntervalExtension: g,
      });
    async function E() {
      if (
        (await r("WAWebNetworkStatus").checkOnline("updater_poll"),
        !navigator.onLine || !r("WAWebNetworkStatus").online)
      )
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Update check skipped because user is offline.",
              ])),
          ),
          !1
        );
      var t = o("WAWebBuildConstants").VERSION_TERTIARY;
      try {
        var n = await r("WAWebPonyfillsFetch")(
          p + "?subplatform=web&revision=" + t,
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
          },
        );
        if (!n.ok)
          throw r("err")(
            "{status: " + n.status + ", message: " + n.statusText + "}",
          );
        var a = await n.json(),
          i = new Date().toISOString();
        if (
          (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Updater: Checked at ",
                "",
              ])),
            i,
          ),
          (v = 0),
          !(a != null && a.isBroken))
        )
          return !1;
        e: {
          var l = a == null ? void 0 : a.action;
          if (l === S.SOFT_REFRESH) {
            return (o("WAWebUpdater").Updater.showSoftUpdateBanner(), !0);
            break e;
          }
          if (l === S.HARD_REFRESH) {
            return (
              o("WAWebUpdater")
                .Updater.update({ belowHard: R, belowSoft: !1 })
                .catch(function (e) {
                  o("WALogger")
                    .LOG(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "Updater: hard update failed with ",
                          "",
                        ])),
                      e,
                    )
                    .sendLogs("SPIN hard refresh failed");
                }),
              !0
            );
            break e;
          }
          if (l === void 0) break e;
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              l,
          );
        }
      } catch (e) {
        ((v += 1),
          v >= 3
            ? (o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "Updater: Version check failed for ",
                      " consecutive times: ",
                      "",
                    ])),
                  v,
                  e,
                )
                .sendLogs("updater-spin-version-check-failed"),
              (v = 0))
            : o("WALogger").ERROR(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "Updater: Version check failed: ",
                    "",
                  ])),
                e,
              ));
      }
      return !1;
    }
    async function k() {
      if (r("WAWebEnvironment").isWindows) return !0;
      var e = Date.now() - h;
      if (e > C)
        return (
          o("WAWebUpdater")
            .Updater.update({ belowHard: R, belowSoft: !1 })
            .catch(function (e) {
              o("WALogger")
                .LOG(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "Updater: hard update failed with ",
                      "",
                    ])),
                  e,
                )
                .sendLogs("thirty day hard expiration failed");
            }),
          !0
        );
      if (r("gkx")("18269") && !b && (await E())) return !0;
      var t = I();
      return (
        t != null && !b && (await t.autoRefreshWhenHidden()),
        (e > y ||
          (o("WAWebCurrentUser").isEmployee() &&
            e > o("WATimeUtils").DAY_MILLISECONDS)) &&
          o("WAWebUpdater").Updater.showSoftUpdateBanner(),
        (b = !1),
        !0
      );
    }
    function I() {
      return n("cr:27423") != null && r("gkx")("11017")
        ? n("cr:27423")
        : n("cr:37159") != null && r("gkx")("9092")
          ? n("cr:37159")
          : null;
    }
    ((l.updatePoll = L), (l.checkForUpdates = k));
  },
  98,
);
