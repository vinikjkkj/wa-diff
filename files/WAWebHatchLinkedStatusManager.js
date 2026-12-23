__d(
  "WAWebHatchLinkedStatusManager",
  [
    "WALogger",
    "WAPromiseDelays",
    "WAResolvable",
    "WAWebBoolFunc",
    "WAWebCanonicalGating",
    "WAWebCanonicalUtils",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedStatusFetchFailure",
    "WAWebHatchLinkedStatusWaitLog",
    "WAWebLocalStorage",
    "WAWebNoop",
    "WAWebUserPrefsMeUser",
    "WAWebWamEnumMuseChannelStatus",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g = "hatch-linked-status",
      h = "hatch-ever-linked",
      y = [2e3, 8e3, 3e4],
      C = 0.5,
      b = (function () {
        function t() {
          ((this.$1 = null),
            (this.$2 = "not_loaded"),
            (this.$3 = null),
            (this.$4 = null),
            (this.$5 = !1),
            (this.$6 = null),
            (this.$7 = !1),
            (this.$8 = null),
            (this.$9 = []),
            (this.$10 = null),
            (this.$11 = o("WAWebBoolFunc").returnFalse),
            (this.$12 = 0),
            (this.$13 = null),
            (this.$14 = null),
            (this.$15 = null),
            (this.$16 = null),
            (this.$17 = new (o("WAResolvable").Resolvable)()),
            (this.$18 = !1),
            (this.$19 = null),
            (this.$20 = r("WAWebNoop")));
        }
        var n = t.prototype;
        return (
          (n.registerFetcher = function (t, n) {
            if (
              (n === void 0 && (n = o("WAWebBoolFunc").returnFalse),
              !(t === this.$10 && n === this.$11))
            ) {
              var e = this.$13 != null || this.$19 != null;
              ((this.$10 = t),
                (this.$11 = n),
                this.$21(),
                e && this.fetchAndUpdateStatus());
            }
          }),
          (n.subscribeToLinkedStatus = function (t) {
            var e = this;
            return (
              this.$9.push(t),
              function () {
                e.$9 = e.$9.filter(function (e) {
                  return e !== t;
                });
              }
            );
          }),
          (n.getLinkedStatus = function () {
            return this.$1;
          }),
          (n.getLinkedStatusState = function () {
            return this.$2;
          }),
          (n.getLastConfirmedLinkedStatusState = function () {
            return this.$3;
          }),
          (n.getMuseChannelStatusForLogging = function () {
            var e = this;
            return (function (t) {
              if (t === "linked")
                return o("WAWebWamEnumMuseChannelStatus").MUSE_CHANNEL_STATUS
                  .CHANNEL_CONNECTED;
              if (t === "unlinked" && e.$22())
                return o("WAWebWamEnumMuseChannelStatus").MUSE_CHANNEL_STATUS
                  .CHANNEL_DISCONNECTED;
              if (t === "unlinked")
                return o("WAWebWamEnumMuseChannelStatus").MUSE_CHANNEL_STATUS
                  .CHANNEL_NEVER_CONNECTED;
              if (t == null)
                return o("WAWebWamEnumMuseChannelStatus").MUSE_CHANNEL_STATUS
                  .UNKNOWN;
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  t,
              );
            })(this.getKnownConfirmedLinkedStatusState());
          }),
          (n.isLinked = function () {
            return this.$3 === "linked";
          }),
          (n.isUnlinked = function () {
            return this.$3 === "unlinked";
          }),
          (n.getKnownConfirmedLinkedStatusState = function () {
            var e;
            return (e = this.$3) != null ? e : D();
          }),
          (n.fetchConfirmedLinkedStatusStateIfUnknown = async function (t) {
            var e,
              n =
                (t == null ? void 0 : t.ignoreStoredState) === !0
                  ? this.$3
                  : this.getKnownConfirmedLinkedStatusState();
            if (n != null) return n;
            if (
              this.$13 == null ||
              this.$14 !==
                ((e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
                  ? void 0
                  : e.toString())
            )
              this.fetchAndUpdateStatus();
            else {
              var r;
              (r = this.$16) == null || r.resolve();
            }
            return this.$23((t == null ? void 0 : t.followRetries) === !0);
          }),
          (n.canAwaitConfirmedLinkedStatusState = function () {
            return this.$10 != null && !P();
          }),
          (n.markUnlinked = function () {
            (this.$24(),
              (this.$1 = null),
              (this.$2 = "unlinked"),
              (this.$3 = "unlinked"),
              R("unlinked"),
              this.$21(),
              this.$25());
          }),
          (n.resetForTests = function () {
            var e, t;
            ((this.$1 = null),
              (this.$2 = "not_loaded"),
              (this.$3 = null),
              (this.$4 = null),
              (e = this.$8) == null || e.call(this),
              (this.$8 = null),
              (this.$5 = !1),
              (this.$6 = null),
              (this.$7 = !1),
              (this.$9 = []),
              (this.$10 = null),
              (this.$11 = o("WAWebBoolFunc").returnFalse),
              (this.$14 = null),
              (this.$15 = null),
              (t = this.$16) == null || t.resolve(),
              this.$21(),
              T(),
              I());
          }),
          (n.fetchAndUpdateStatus = function (n) {
            var t,
              a = this;
            if (this.$13 != null) {
              var i;
              if (
                this.$14 ===
                ((i = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
                  ? void 0
                  : i.toString())
              )
                return ((this.$18 = !0), !0);
              this.$21();
            }
            var l = this.$10;
            if (l == null)
              return (
                o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[HatchLinkedStatusManager] no fetcher registered, skipping",
                    ])),
                ),
                !1
              );
            var s = r("justknobx")._("7616");
            if (s && (n == null ? void 0 : n.skipCanonicalWait) !== !0 && P())
              return (this.$26(), !0);
            this.$27();
            var u = this.$12,
              c =
                (t = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
                  ? void 0
                  : t.toString(),
              d = function () {
                var e;
                return (
                  u === a.$12 &&
                  ((e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
                    ? void 0
                    : e.toString()) === c
                );
              },
              m = new (o("WAResolvable").Resolvable)(),
              p = this.$28({
                fetcher: l,
                isCurrent: d,
                onRetry: function () {
                  var e = m;
                  ((m = new (o("WAResolvable").Resolvable)()),
                    a.$15 === e.promise && (a.$15 = m.promise),
                    e.resolve());
                },
                retryDelaysMs: s ? y : [],
              })
                .then(function (e) {
                  e.kind === "dropped" || !d() || a.$29(e.status);
                })
                .catch(function (e) {
                  d() &&
                    (o(
                      "WAWebHatchLinkedStatusFetchFailure",
                    ).logHatchLinkedStatusFetchFailure(e),
                    a.$30());
                });
            ((this.$13 = p), (this.$14 = c), (this.$15 = m.promise));
            var _ = function () {
              a.$13 === p &&
                ((a.$13 = null),
                a.$18 && ((a.$18 = !1), a.fetchAndUpdateStatus()));
            };
            return (p.then(_, _), !0);
          }),
          (n.$26 = function () {
            var e,
              t = this,
              n = this.$19,
              r = this.$12,
              a =
                (e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
                  ? void 0
                  : e.toString();
            if (
              !(
                (n == null ? void 0 : n.generation) === r &&
                (n == null ? void 0 : n.owner) === a
              )
            ) {
              var i = { generation: r, owner: a };
              (this.$27(),
                (this.$19 = i),
                (this.$20 = o(
                  "WAWebHatchLinkedStatusWaitLog",
                ).startHatchLinkedStatusWaitClock("fetch")),
                o("WAWebCanonicalUtils")
                  .waitForCanonicalPresent()
                  .then(function () {
                    var e;
                    t.$19 === i &&
                      (t.$27(),
                      r === t.$12 &&
                        ((e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) ==
                        null
                          ? void 0
                          : e.toString()) === a &&
                        t.fetchAndUpdateStatus());
                  }));
            }
          }),
          (n.$27 = function () {
            ((this.$19 = null), this.$20(), (this.$20 = r("WAWebNoop")));
          }),
          (n.$28 = async function (t) {
            var e = t.attempt,
              n = e === void 0 ? 0 : e,
              r = t.fetcher,
              o = t.isCurrent,
              a = t.onRetry,
              i = t.retryDelaysMs;
            try {
              return { kind: "fetched", status: await r() };
            } catch (e) {
              var l = i[n];
              if (l == null || !this.$11(e)) throw e;
              (await Promise.resolve(), a(), await this.$31(v(l), o));
            }
            return o()
              ? this.$28({
                  attempt: n + 1,
                  fetcher: r,
                  isCurrent: o,
                  onRetry: a,
                  retryDelaysMs: i,
                })
              : { kind: "dropped" };
          }),
          (n.$31 = async function (t, n) {
            var e = new (o("WAResolvable").Resolvable)();
            (n() && (this.$16 = e),
              await Promise.race([o("WAPromiseDelays").delayMs(t), e.promise]),
              this.$16 === e && (this.$16 = null));
          }),
          (n.$23 = async function (t) {
            var e = this.$13,
              n = this.$15;
            if (e == null || n == null || this.$3 != null) return this.$3;
            var r = await Promise.race([
              e.then(o("WAWebBoolFunc").returnFalse),
              this.$17.promise.then(o("WAWebBoolFunc").returnFalse),
              n.then(o("WAWebBoolFunc").returnTrue),
            ]);
            return r && !t && this.$13 === e ? this.$3 : this.$23(t);
          }),
          (n.$29 = function (t) {
            var e = t != null && S(t) ? "linked" : "unlinked";
            ((this.$1 = t),
              (this.$2 = e),
              (this.$3 = e),
              this.$24(),
              R(e),
              e === "linked" && this.$32(),
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[HatchLinkedStatusManager] fetched linked status",
                  ])),
              ),
              this.$25());
          }),
          (n.$22 = function () {
            return (this.$24(), this.$7);
          }),
          (n.$24 = function () {
            var e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
            if (!(this.$5 && this.$6 === e)) {
              ((this.$6 = e), (this.$5 = !0));
              var t = E(e),
                n = !t && D() === "linked";
              ((this.$7 = t || n), n && L(e), this.$33());
            }
          }),
          (n.$32 = function () {
            this.$7 || ((this.$7 = !0), L(this.$6));
          }),
          (n.$33 = function () {
            var e = this;
            if (!(this.$8 != null || typeof window == "undefined")) {
              var t = function (n) {
                n.key === h && k(n.newValue, e.$6) && (e.$7 = !0);
              };
              (window.addEventListener("storage", t),
                (this.$8 = function () {
                  return window.removeEventListener("storage", t);
                }));
            }
          }),
          (n.$30 = function () {
            ((this.$2 = "failed"), this.$25());
          }),
          (n.$21 = function () {
            ((this.$12 += 1),
              (this.$13 = null),
              (this.$18 = !1),
              this.$27(),
              o(
                "WAWebHatchLinkedStatusWaitLog",
              ).endHatchLinkedStatusWaitClocks(),
              (this.$16 = null),
              this.$17.resolve(),
              (this.$17 = new (o("WAResolvable").Resolvable)()));
          }),
          (n.$34 = function () {
            var e = this,
              t = (function (t) {
                if (t === "linked") {
                  var n;
                  return (n = e.$1) == null ? void 0 : n.channelFbid;
                }
                return t === "unlinked" ? "" : null;
              })(this.$2);
            t == null ||
              t === this.$4 ||
              (this.$4 != null &&
                o(
                  "WAWebHatchLinkedAccountEpoch",
                ).advanceHatchLinkedAccountEpoch(),
              (this.$4 = t));
          }),
          (n.$25 = function () {
            this.$34();
            for (var e of [].concat(this.$9))
              try {
                e(this.$1);
              } catch (e) {
                o("WALogger")
                  .WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[HatchLinkedStatusManager] a linked status listener threw",
                      ])),
                  )
                  .sendLogs("hatch-linked-status-listener-failed", {
                    sampling: 0.01,
                  });
              }
          }),
          t
        );
      })();
    function v(e) {
      return e * (1 + (Math.random() - 0.5) * C);
    }
    function S(e) {
      return e.hasChannel && e.status === "ACTIVE" && e.isPaired;
    }
    function R(e) {
      try {
        var t,
          n =
            (t = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
              ? void 0
              : t.toString();
        n != null &&
          (r("WAWebLocalStorage") == null ||
            r("WAWebLocalStorage").setItem(
              g,
              JSON.stringify({ owner: n, state: e }),
            ));
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[HatchLinkedStatusManager] storing the confirmed state failed",
              ])),
          )
          .sendLogs("hatch-linked-status-store-failed", { sampling: 0.01 });
      }
    }
    function L(e) {
      try {
        e != null &&
          (r("WAWebLocalStorage") == null ||
            r("WAWebLocalStorage").setItem(
              h,
              JSON.stringify({ owner: e.toString() }),
            ));
      } catch (e) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[HatchLinkedStatusManager] storing the ever-linked flag failed",
              ])),
          )
          .sendLogs("hatch-ever-linked-store-failed", { sampling: 0.01 });
      }
    }
    function E(e) {
      try {
        return k(
          r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(h),
          e,
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[HatchLinkedStatusManager] reading the ever-linked flag failed",
                ])),
            )
            .sendLogs("hatch-ever-linked-read-failed", { sampling: 0.01 }),
          !1
        );
      }
    }
    function k(e, t) {
      if (e == null || t == null) return !1;
      try {
        var n = JSON.parse(e);
        return n != null && typeof n == "object" && n.owner === t.toString();
      } catch (e) {
        return !1;
      }
    }
    function I() {
      try {
        r("WAWebLocalStorage") == null || r("WAWebLocalStorage").removeItem(h);
      } catch (e) {
        o("WALogger")
          .WARN(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[HatchLinkedStatusManager] clearing the ever-linked flag failed",
              ])),
          )
          .sendLogs("hatch-ever-linked-clear-failed", { sampling: 0.01 });
      }
    }
    function T() {
      try {
        r("WAWebLocalStorage") == null || r("WAWebLocalStorage").removeItem(g);
      } catch (e) {
        o("WALogger")
          .WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[HatchLinkedStatusManager] clearing the confirmed state failed",
              ])),
          )
          .sendLogs("hatch-linked-status-clear-failed", { sampling: 0.01 });
      }
    }
    function D() {
      try {
        var e,
          t =
            (e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
              ? void 0
              : e.toString(),
          n =
            r("WAWebLocalStorage") == null
              ? void 0
              : r("WAWebLocalStorage").getItem(g);
        return t == null || n == null ? null : x(JSON.parse(n), t);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[HatchLinkedStatusManager] reading the confirmed state failed",
                ])),
            )
            .sendLogs("hatch-linked-status-read-failed", { sampling: 0.01 }),
          null
        );
      }
    }
    function x(e, t) {
      if (e == null || typeof e != "object") return null;
      var n = e.owner,
        r = e.state;
      return n === t && (r === "linked" || r === "unlinked") ? r : null;
    }
    var $ = new b();
    function P() {
      return (
        !o("WAWebCanonicalUtils").isCanonicalPresent() &&
        o("WAWebCanonicalGating").isCanonicalEnabled()
      );
    }
    var N = $;
    l.default = N;
  },
  98,
);
