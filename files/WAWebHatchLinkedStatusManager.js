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
      p = "hatch-linked-status",
      _ = [2e3, 8e3, 3e4],
      f = 0.5,
      g = (function () {
        function t() {
          ((this.$1 = null),
            (this.$2 = "not_loaded"),
            (this.$3 = null),
            (this.$4 = null),
            (this.$5 = !1),
            (this.$6 = []),
            (this.$7 = null),
            (this.$8 = o("WAWebBoolFunc").returnFalse),
            (this.$9 = 0),
            (this.$10 = null),
            (this.$11 = null),
            (this.$12 = null),
            (this.$13 = null),
            (this.$14 = new (o("WAResolvable").Resolvable)()),
            (this.$15 = !1),
            (this.$16 = null),
            (this.$17 = r("WAWebNoop")));
        }
        var n = t.prototype;
        return (
          (n.registerFetcher = function (t, n) {
            if (
              (n === void 0 && (n = o("WAWebBoolFunc").returnFalse),
              !(t === this.$7 && n === this.$8))
            ) {
              var e = this.$10 != null || this.$16 != null;
              ((this.$7 = t),
                (this.$8 = n),
                this.$18(),
                e && this.fetchAndUpdateStatus());
            }
          }),
          (n.subscribeToLinkedStatus = function (t) {
            var e = this;
            return (
              this.$6.push(t),
              function () {
                e.$6 = e.$6.filter(function (e) {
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
              return t === "linked"
                ? o("WAWebWamEnumMuseChannelStatus").MUSE_CHANNEL_STATUS
                    .CHANNEL_CONNECTED
                : t === "unlinked" && e.$5
                  ? o("WAWebWamEnumMuseChannelStatus").MUSE_CHANNEL_STATUS
                      .CHANNEL_DISCONNECTED
                  : o("WAWebWamEnumMuseChannelStatus").MUSE_CHANNEL_STATUS
                      .UNKNOWN;
            })(this.$2);
          }),
          (n.isLinked = function () {
            return this.$3 === "linked";
          }),
          (n.isUnlinked = function () {
            return this.$3 === "unlinked";
          }),
          (n.getKnownConfirmedLinkedStatusState = function () {
            var e;
            return (e = this.$3) != null ? e : v();
          }),
          (n.fetchConfirmedLinkedStatusStateIfUnknown = async function (t) {
            var e,
              n =
                (t == null ? void 0 : t.ignoreStoredState) === !0
                  ? this.$3
                  : this.getKnownConfirmedLinkedStatusState();
            if (n != null) return n;
            if (
              this.$10 == null ||
              this.$11 !==
                ((e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
                  ? void 0
                  : e.toString())
            )
              this.fetchAndUpdateStatus();
            else {
              var r;
              (r = this.$13) == null || r.resolve();
            }
            return this.$19();
          }),
          (n.markUnlinked = function () {
            ((this.$1 = null),
              (this.$2 = "unlinked"),
              (this.$3 = "unlinked"),
              C("unlinked"),
              this.$18(),
              this.$20());
          }),
          (n.resetForTests = function () {
            var e;
            ((this.$1 = null),
              (this.$2 = "not_loaded"),
              (this.$3 = null),
              (this.$4 = null),
              (this.$5 = !1),
              (this.$6 = []),
              (this.$7 = null),
              (this.$8 = o("WAWebBoolFunc").returnFalse),
              (this.$11 = null),
              (this.$12 = null),
              (e = this.$13) == null || e.resolve(),
              this.$18(),
              b());
          }),
          (n.fetchAndUpdateStatus = function (n) {
            var t,
              a = this;
            if (this.$10 != null) {
              var i;
              if (
                this.$11 ===
                ((i = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
                  ? void 0
                  : i.toString())
              )
                return ((this.$15 = !0), !0);
              this.$18();
            }
            var l = this.$7;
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
            if (
              s &&
              (n == null ? void 0 : n.skipCanonicalWait) !== !0 &&
              !o("WAWebCanonicalUtils").isCanonicalPresent() &&
              o("WAWebCanonicalGating").isCanonicalEnabled()
            )
              return (this.$21(), !0);
            this.$22();
            var u = this.$9,
              c =
                (t = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
                  ? void 0
                  : t.toString(),
              d = function () {
                var e;
                return (
                  u === a.$9 &&
                  ((e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
                    ? void 0
                    : e.toString()) === c
                );
              },
              m = new (o("WAResolvable").Resolvable)(),
              p = this.$23({
                fetcher: l,
                isCurrent: d,
                onRetry: function () {
                  var e = m;
                  ((m = new (o("WAResolvable").Resolvable)()),
                    a.$12 === e.promise && (a.$12 = m.promise),
                    e.resolve());
                },
                retryDelaysMs: s ? _ : [],
              })
                .then(function (e) {
                  e.kind === "dropped" || !d() || a.$24(e.status);
                })
                .catch(function (e) {
                  d() &&
                    (o(
                      "WAWebHatchLinkedStatusFetchFailure",
                    ).logHatchLinkedStatusFetchFailure(e),
                    a.$25());
                });
            ((this.$10 = p), (this.$11 = c), (this.$12 = m.promise));
            var f = function () {
              a.$10 === p &&
                ((a.$10 = null),
                a.$15 && ((a.$15 = !1), a.fetchAndUpdateStatus()));
            };
            return (p.then(f, f), !0);
          }),
          (n.$21 = function () {
            var e,
              t = this,
              n = this.$16,
              r = this.$9,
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
              (this.$22(),
                (this.$16 = i),
                (this.$17 = o(
                  "WAWebHatchLinkedStatusWaitLog",
                ).startHatchLinkedStatusWaitClock("fetch")),
                o("WAWebCanonicalUtils")
                  .waitForCanonicalPresent()
                  .then(function () {
                    var e;
                    t.$16 === i &&
                      (t.$22(),
                      r === t.$9 &&
                        ((e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) ==
                        null
                          ? void 0
                          : e.toString()) === a &&
                        t.fetchAndUpdateStatus());
                  }));
            }
          }),
          (n.$22 = function () {
            ((this.$16 = null), this.$17(), (this.$17 = r("WAWebNoop")));
          }),
          (n.$23 = async function (t) {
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
              if (l == null || !this.$8(e)) throw e;
              (await Promise.resolve(), a(), await this.$26(h(l), o));
            }
            return o()
              ? this.$23({
                  attempt: n + 1,
                  fetcher: r,
                  isCurrent: o,
                  onRetry: a,
                  retryDelaysMs: i,
                })
              : { kind: "dropped" };
          }),
          (n.$26 = async function (t, n) {
            var e = new (o("WAResolvable").Resolvable)();
            (n() && (this.$13 = e),
              await Promise.race([o("WAPromiseDelays").delayMs(t), e.promise]),
              this.$13 === e && (this.$13 = null));
          }),
          (n.$19 = async function () {
            var e = this.$10,
              t = this.$12;
            if (e == null || t == null || this.$3 != null) return this.$3;
            var n = await Promise.race([
              e.then(o("WAWebBoolFunc").returnFalse),
              this.$14.promise.then(o("WAWebBoolFunc").returnFalse),
              t.then(o("WAWebBoolFunc").returnTrue),
            ]);
            return n && this.$10 === e ? this.$3 : this.$19();
          }),
          (n.$24 = function (t) {
            var e = t != null && y(t) ? "linked" : "unlinked";
            ((this.$1 = t),
              (this.$2 = e),
              (this.$3 = e),
              e === "linked" && (this.$5 = !0),
              C(e),
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[HatchLinkedStatusManager] fetched linked status",
                  ])),
              ),
              this.$20());
          }),
          (n.$25 = function () {
            ((this.$2 = "failed"), this.$20());
          }),
          (n.$18 = function () {
            ((this.$9 += 1),
              (this.$10 = null),
              (this.$15 = !1),
              this.$22(),
              o(
                "WAWebHatchLinkedStatusWaitLog",
              ).endHatchLinkedStatusWaitClocks(),
              (this.$13 = null),
              this.$14.resolve(),
              (this.$14 = new (o("WAResolvable").Resolvable)()));
          }),
          (n.$27 = function () {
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
          (n.$20 = function () {
            this.$27();
            for (var e of [].concat(this.$6))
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
    function h(e) {
      return e * (1 + (Math.random() - 0.5) * f);
    }
    function y(e) {
      return e.hasChannel && e.status === "ACTIVE" && e.isPaired;
    }
    function C(e) {
      try {
        var t,
          n =
            (t = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
              ? void 0
              : t.toString();
        n != null &&
          (r("WAWebLocalStorage") == null ||
            r("WAWebLocalStorage").setItem(
              p,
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
    function b() {
      try {
        r("WAWebLocalStorage") == null || r("WAWebLocalStorage").removeItem(p);
      } catch (e) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[HatchLinkedStatusManager] clearing the confirmed state failed",
              ])),
          )
          .sendLogs("hatch-linked-status-clear-failed", { sampling: 0.01 });
      }
    }
    function v() {
      try {
        var e,
          t =
            (e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
              ? void 0
              : e.toString(),
          n =
            r("WAWebLocalStorage") == null
              ? void 0
              : r("WAWebLocalStorage").getItem(p);
        return t == null || n == null ? null : S(JSON.parse(n), t);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[HatchLinkedStatusManager] reading the confirmed state failed",
                ])),
            )
            .sendLogs("hatch-linked-status-read-failed", { sampling: 0.01 }),
          null
        );
      }
    }
    function S(e, t) {
      if (e == null || typeof e != "object") return null;
      var n = e.owner,
        r = e.state;
      return n === t && (r === "linked" || r === "unlinked") ? r : null;
    }
    var R = new g(),
      L = R;
    l.default = L;
  },
  98,
);
