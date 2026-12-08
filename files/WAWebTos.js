__d(
  "WAWebTos",
  [
    "WACustomError",
    "WAExponentialBackoff",
    "WALogger",
    "WAPromiseDelays",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebBackendErrors",
    "WAWebBizBroadcastGenAIToS",
    "WAWebBizBroadcastTos",
    "WAWebBotBaseGating",
    "WAWebBotGating",
    "WAWebBotTosIds",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebEventEmitter",
    "WAWebGetUserDisclosuresAction",
    "WAWebMmSignalSharingGatingUtils",
    "WAWebMmSignalSharingTos",
    "WAWebMobilePlatforms",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebTosGatingUtils",
    "WAWebTosJob",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsStore",
    "WAWebUserUtils",
    "WAWebWamoNewsletterGatingUtils",
    "cr:34785",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = (e = n("cr:34785")) != null ? e : null,
      f = "20210210",
      g = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, "Unknown user notice id: " + t) || this),
            (n.name = "UnknownUserNoticeIdError"),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError),
      h = { minTimeout: 1e3, maxTimeout: 16e3, retries: 5 },
      y = new AbortController().signal;
    function C() {
      return o("WAWebABProps").getABPropConfigValue("web_memlab_fixes_4")
        ? h
        : babelHelpers.extends({}, h, { signal: y });
    }
    var b = (function (e) {
      function t() {
        for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
          r[a] = arguments[a];
        return (
          (t = e.call.apply(e, [this].concat(r)) || this),
          (t.$TosManagerImpl$p_1 = []),
          (t.$TosManagerImpl$p_2 =
            o("WAWebTosJob").DEFAULT_TOS_REFRESH_INTERVAL * 1e3),
          babelHelpers.assertThisInitialized(t) ||
            babelHelpers.assertThisInitialized(t)
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.clearDisclosureNoticeIds_TESTONLY = function () {
          this.$TosManagerImpl$p_1 = [];
        }),
        (n.$TosManagerImpl$p_3 = function () {
          var e = new Set();
          if (
            (o("WAWebTosGatingUtils").tosFetchEnabled() && e.add(f),
            o("WAWebBotBaseGating").isBotEnabled())
          ) {
            var t;
            (e.add((t = o("WAWebBotTosIds")).getBotAgentTosId()),
              e.add(t.getBotInvokeTosId()),
              e.add(t.getBotShortcutTosId()),
              e.add(t.getBotLegacyShortcutTosId()),
              e.add(t.getBotLegacyInvokeTosId()));
            var n = o("WAWebBotGating").getMasterBotNoticeId();
            n != null && e.add(n.toString());
            var r = o("WAWebBotTosIds").getBusinessAssistantLegacyNoticeId();
            r != null && e.add(r.toString());
          }
          return (
            (o("WAWebBotBaseGating").isBizBot1pEnabled() ||
              o("WAWebBotBaseGating").isBizBot3pEnabled()) &&
              e.add(o("WAWebBotTosIds").getBizBotTosId()),
            o(
              "WAWebMmSignalSharingGatingUtils",
            ).isMmSignalSharingDisclosureEnabled() &&
              e.add(
                o(
                  "WAWebMmSignalSharingTos",
                ).getMmSignalSharingDisclosureTosId(),
              ),
            Array.from(e)
          );
        }),
        (n.$TosManagerImpl$p_4 = function () {
          var e = this.$TosManagerImpl$p_3().concat(this.$TosManagerImpl$p_1);
          return e;
        }),
        (n.$TosManagerImpl$p_5 = function () {
          var e = this;
          return function () {
            return e.$TosManagerImpl$p_4();
          };
        }),
        (n.$TosManagerImpl$p_6 = function (t) {
          var e = new Set(this.$TosManagerImpl$p_1.concat(t));
          this.$TosManagerImpl$p_1 = Array.from(e);
        }),
        (n.registerDisclosureNoticeIds = function (t) {
          this.$TosManagerImpl$p_6(t);
        }),
        (n.getLastAcceptedTime = function (t) {
          var e = this.$TosManagerImpl$p_7(t),
            n = r("WAWebUserPrefsStore").getUser(e);
          return n != null && typeof n == "number"
            ? o("WATimeUtils").castToUnixTime(n)
            : null;
        }),
        (n.getState = function (t) {
          if (_ != null) return _(t, this.$TosManagerImpl$p_5());
          try {
            var e = this.getStoreKey(t),
              n = r("WAWebUserPrefsStore").getUser(e),
              a =
                typeof n == "string" &&
                (n === "UNKNOWN" ||
                  n === "NOT_ACCEPTED" ||
                  n === "SHOWN" ||
                  n === "SOFT_OPT_IN" ||
                  n === "ACCEPTED")
                  ? n
                  : "UNKNOWN";
            return a;
          } catch (e) {
            return (
              e instanceof g ||
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "Unexpected error when getting notice id state: ",
                        "",
                      ])),
                    t,
                  )
                  .tags("tos-manager")
                  .sendLogs("Unexpected error when getting notice id state"),
              "UNKNOWN"
            );
          }
        }),
        (n.setState = function (t, n, r) {
          this.$TosManagerImpl$p_1.includes(t) ||
          (v() && this.$TosManagerImpl$p_3().includes(t))
            ? (this.$TosManagerImpl$p_8(t, n, r), this.trigger("change"))
            : o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "ToS state manager unrecognized user notice id: ",
                    "",
                  ])),
                t,
              );
        }),
        (n.$TosManagerImpl$p_8 = function (t, n, o) {
          (r("WAWebUserPrefsStore").setUser(this.getStoreKey(t), n),
            n === "ACCEPTED" && o != null
              ? r("WAWebUserPrefsStore").setUser(this.$TosManagerImpl$p_7(t), o)
              : r("WAWebUserPrefsStore").setUser(
                  this.$TosManagerImpl$p_7(t),
                  void 0,
                ));
        }),
        (n.run = async function (t) {
          var e = this;
          if (
            !(
              !v() &&
              !o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
              !o(
                "WAWebBusinessBroadcastsGatingUtils",
              ).isBizBroadcastSendWebEnabledNoExposure() &&
              this.$TosManagerImpl$p_1.length === 0
            )
          ) {
            try {
              await o("WAExponentialBackoff").exponentialBackoff(
                C(),
                function (t, n) {
                  return e.$TosManagerImpl$p_9().catch(function (e) {
                    if (
                      e instanceof o("WAWebBackendErrors").ServerStatusCodeError
                    )
                      e: {
                        if (e.statusCode === 500) {
                          return (
                            o("WALogger").WARN(
                              c ||
                                (c = babelHelpers.taggedTemplateLiteralLoose([
                                  "[TosManager] query failed: ",
                                  " (retry ",
                                  ")",
                                ])),
                              e.message,
                              n,
                            ),
                            t(e)
                          );
                          break e;
                        }
                        break e;
                      }
                    throw e;
                  });
                },
              );
            } catch (e) {
              if (
                (o("WALogger")
                  .ERROR(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "ToS state manager state pull failed, error: ",
                        "",
                      ])),
                    e,
                  )
                  .verbose()
                  .sendLogs("ToS state manager run failed"),
                !(
                  e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
                  e.statusCode === 500
                ))
              )
                return;
            }
            if (
              (t == null ? void 0 : t.singleRun) !== !0 &&
              this.$TosManagerImpl$p_10(this.$TosManagerImpl$p_4()).length > 0
            ) {
              var n =
                o("WAWebUserUtils").getMaybeMePnLessOrFallback_DO_NOT_USE();
              (await o("WAPromiseDelays").delayMs(this.$TosManagerImpl$p_2),
                o("WAWebUserUtils").getMaybeMePnLessOrFallback_DO_NOT_USE() ===
                  n && this.run());
            }
          }
        }),
        (n.$TosManagerImpl$p_9 = async function () {
          var e = this;
          if (o("WAWebUserUtils").hasLoggedIn()) {
            var t = await Promise.all([
                this.$TosManagerImpl$p_11(),
                this.$TosManagerImpl$p_12(),
              ]),
              n = t[0],
              a = t[1];
            this.$TosManagerImpl$p_2 = Math.min(n.refresh, a.refresh) * 1e3;
            var i = n.notice.concat(a.notice),
              l = new Set(this.$TosManagerImpl$p_4()),
              s = !1;
            (i
              .filter(function (e) {
                return l.has(e.id);
              })
              .forEach(function (t) {
                var n = t.state ? "ACCEPTED" : "NOT_ACCEPTED",
                  o = e.getStoreKey(t.id),
                  a = r("WAWebUserPrefsStore").getUser(o);
                (a === "SHOWN" && n === "NOT_ACCEPTED") ||
                  (a !== n &&
                    (r("WAWebUserPrefsStore").setUser(o, n),
                    e.$TosManagerImpl$p_8(t.id, n, t.timestamp),
                    (s = !0)));
              }),
              r("WAWebUserPrefsStore").setUser(
                o("WAWebUserPrefsKeys").KEYS.TOS_STATE_FETCH_ITERATION,
                o("WAWebTosGatingUtils").tosFetchIteration(),
              ),
              s && this.trigger("change"));
          }
        }),
        (n.$TosManagerImpl$p_13 = function () {
          return {
            refresh: o("WAWebTosJob").DEFAULT_TOS_REFRESH_INTERVAL,
            notice: [],
          };
        }),
        (n.$TosManagerImpl$p_11 = function () {
          if (!v()) return Promise.resolve(this.$TosManagerImpl$p_13());
          var e = this.$TosManagerImpl$p_10(this.$TosManagerImpl$p_3());
          return e.length > 0
            ? o("WAWebTosJob").queryTosState(e)
            : Promise.resolve(this.$TosManagerImpl$p_13());
        }),
        (n.$TosManagerImpl$p_12 = function () {
          return (
            o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
              this.populateTosManagerNewsletterIds(),
            o(
              "WAWebBusinessBroadcastsGatingUtils",
            ).isBizBroadcastSendWebEnabledNoExposure() &&
              this.populateTosManagerBizBroadcastIds(),
            this.$TosManagerImpl$p_1.length === 0
              ? Promise.resolve(this.$TosManagerImpl$p_13())
              : o("WAWebGetUserDisclosuresAction").getUserDisclosuresAction()
          );
        }),
        (n.$TosManagerImpl$p_10 = function (t) {
          var e = this,
            n =
              parseInt(
                String(
                  r("WAWebUserPrefsStore").getUser(
                    o("WAWebUserPrefsKeys").KEYS.TOS_STATE_FETCH_ITERATION,
                  ),
                ),
                10,
              ) || 0;
          if (o("WAWebTosGatingUtils").tosFetchIteration() > n) return t;
          var a = t.map(function (t) {
            return e.getState(t);
          });
          return t.filter(function (e, t) {
            return a[t] !== "ACCEPTED";
          });
        }),
        (n.getStoreKey = function (t) {
          var e = new Set(this.$TosManagerImpl$p_4());
          if (e.has(t)) return "TOS_STATE_" + t;
          throw new g(t);
        }),
        (n.$TosManagerImpl$p_7 = function (t) {
          var e = new Set(this.$TosManagerImpl$p_4());
          if (e.has(t)) return "TOS_STATE_" + t + "_LAST_ACCEPTED_TIME";
          throw new g(t);
        }),
        (n.maybeUpdateServer = async function (t) {
          var e = this;
          if (v())
            try {
              var n = new Set(t);
              await o("WAExponentialBackoff").exponentialBackoff(
                C(),
                function (t, r) {
                  var a = e.$TosManagerImpl$p_14(n);
                  return a.length > 0
                    ? o("WAWebTosJob")
                        .updateTosState(a)
                        .catch(function (e) {
                          if (
                            e instanceof
                              o("WAWebBackendErrors").ServerStatusCodeError &&
                            e.statusCode === 500
                          )
                            return (
                              o("WALogger").WARN(
                                m ||
                                  (m = babelHelpers.taggedTemplateLiteralLoose([
                                    "[TosManager] session update failed: ",
                                    " (retry ",
                                    ")",
                                  ])),
                                e.message,
                                r,
                              ),
                              t(e)
                            );
                          throw e;
                        })
                    : Promise.resolve();
                },
              );
            } catch (e) {
              o("WALogger")
                .ERROR(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[TosManager] session update failed: ",
                      "",
                    ])),
                  e,
                )
                .verbose()
                .sendLogs(
                  "ToS state manager server session state update failed",
                );
            }
        }),
        (n.$TosManagerImpl$p_14 = function (t) {
          var e = this;
          if (o("WAWebUserUtils").hasLoggedIn()) {
            var n = this.$TosManagerImpl$p_3().map(function (t) {
              return e.getState(t);
            });
            return this.$TosManagerImpl$p_3().filter(function (e, r) {
              return n[r] === "ACCEPTED" && t.has(e);
            });
          }
          return [];
        }),
        (n.$TosManagerImpl$p_15 = function (t) {
          (r("WAWebUserPrefsStore").setUser(this.getStoreKey(t), void 0),
            r("WAWebUserPrefsStore").setUser(
              this.$TosManagerImpl$p_7(t),
              void 0,
            ));
        }),
        (n.resetAllState = function () {
          var e = this;
          (this.$TosManagerImpl$p_4().forEach(function (t) {
            e.$TosManagerImpl$p_15(t);
          }),
            o("WAWebTosJob").deleteTosState(f));
        }),
        (n.resetState = function (t) {
          (this.$TosManagerImpl$p_15(t), o("WAWebTosJob").deleteTosState(t));
        }),
        (n.populateTosManagerNewsletterIds = function () {
          var e = [
            o("WAWebNewsletterGatingUtils").getNewsletterProducerTos(),
            o("WAWebNewsletterGatingUtils").getNewsletterConsumerTos(),
            o("WAWebNewsletterGatingUtils").getNewsletterAdminInviteTos(),
          ].concat(o("WAWebWamoNewsletterGatingUtils").getWamoNotices());
          this.$TosManagerImpl$p_6(e);
        }),
        (n.populateTosManagerBizBroadcastIds = function () {
          if (
            o(
              "WAWebBusinessBroadcastsGatingUtils",
            ).isBizBroadcastSendWebEnabledNoExposure()
          ) {
            var e = o("WAWebBizBroadcastTos").getBizBroadcastTosId();
            e !== "" && this.$TosManagerImpl$p_6([e]);
            var t = o("WAWebBizBroadcastGenAIToS").getBizBroadcastGenAITosId();
            t !== "" && this.$TosManagerImpl$p_6([t]);
          }
        }),
        t
      );
    })(r("WAWebEventEmitter"));
    function v() {
      return (
        o("WAWebTosGatingUtils").tosFetchEnabled() ||
        o("WAWebBotBaseGating").isBizBot1pEnabled() ||
        o("WAWebBotBaseGating").isBizBot3pEnabled() ||
        (o("WAWebMobilePlatforms").isSMB() &&
          o("WAWebBotBaseGating").isBotEnabled())
      );
    }
    var S = new b();
    ((l.TOS_3_ID = f), (l.TosManager = S));
  },
  98,
);
