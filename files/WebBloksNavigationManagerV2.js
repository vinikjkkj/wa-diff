__d(
  "WebBloksNavigationManagerV2",
  [
    "InsecureRandom",
    "WebBloksErrors",
    "WebBloksNavigationCounter",
    "WebBloksRenderDiagnostics",
    "WebBloksSSRUtils",
    "WebBloksScreen",
    "WebBloksUtils",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        o("WebBloksSSRUtils").canUseDOM &&
        window.wbloks_text_input_adopts_hydrated_value === !0
      );
    }
    function s() {}
    var u = null;
    function c(e, t, n) {
      n === void 0 && (n = null);
      try {
        n != null && e > 0 && n(e);
      } finally {
        d(e, t);
      }
    }
    function d(e, t) {
      var n = t ? window.navigation : null,
        r = n == null ? void 0 : n.currentEntry;
      if (n == null || r == null || e <= 0) {
        window.history.go(-e);
        return;
      }
      var o = u,
        a = o != null && o.from === r.key ? o.index : r.index,
        i = n.entries()[a - e];
      if (i == null) {
        window.history.go(-e);
        return;
      }
      var l = n.traverseTo(i.key),
        c = { from: r.key, index: a - e };
      u = c;
      var d = function () {
        u === c && (u = null);
      };
      (l.committed.then(d).catch(d), l.finished.catch(s));
    }
    var m =
        Date.now().toString(36) +
        r("InsecureRandom").random().toString(36).substring(2),
      p = (function () {
        function t(e, t, n, r, a, i) {
          var l = this;
          if (
            (a === void 0 && (a = !1),
            i === void 0 && (i = null),
            (this.screenChangeListener = new (o(
              "WebBloksUtils",
            ).EventEmitter)()),
            (this.screenStacks = []),
            (this.modals = []),
            (this.screensCache = new Map()),
            (this.navigationDirection = "forward"),
            (this.pendingCloses = []),
            (this.pendingOpen = null),
            (this.$1 = !1),
            (this.$2 = null),
            (this.$3 = null),
            (this.$4 = null),
            (this.$5 = !1),
            (this.$6 = null),
            (this.$7 = !0),
            (this.$8 = null),
            (this.$9 = null),
            (this.currentScreenPointer = {
              stackIndex: -1,
              screenIndex: -1,
              isModal: !1,
              modalIndex: -1,
            }),
            (this.$12 = function (e) {
              var t = e.state;
              l.$13(t);
            }),
            (this.$19 = function () {
              document.visibilityState === "hidden"
                ? l.pendingCloses.length > 0 &&
                  l.pendingCloses.map(function () {
                    var e;
                    return (e = l.pendingCloses.pop()) == null ? void 0 : e();
                  })
                : document.visibilityState === "visible" && l.$18("visibility");
            }),
            (this.objectSet = e),
            (this.disableHistoryStack = o("WebBloksSSRUtils").canUseDOM
              ? t
              : !0),
            (this.$10 = a),
            (this.$11 = i),
            e.globalSheetManager.addListener(function () {
              return l.notifyChanged();
            }),
            (this.enableCometRouter = n),
            r)
          ) {
            var s;
            ((this.$1 = !0),
              o("WebBloksSSRUtils").canUseDOM &&
                (s = window.history) != null &&
                s.scrollRestoration &&
                (window.history.scrollRestoration = "manual"));
          }
        }
        var n = t.prototype;
        return (
          (n.$13 = function (t) {
            if (this.$8 == null && !(t == null && r("justknobx")._("7262"))) {
              var e = o("WebBloksUtils").cast(t);
              if (e.isWebBloks) {
                this.navigationDirection = this.$14(
                  babelHelpers.extends({}, e.screenPointer),
                );
                var n = this.getCurrentModalOrScreen();
                this.$6 = null;
                var a =
                    (n == null ? void 0 : n.options.isSSRStackedScreen) !==
                      !0 &&
                    (this.currentScreenPointer.isModal ||
                      (n == null ? void 0 : n.getIsOverlay()) === !0),
                  i = this.$4;
                (this.$15(n) || this.$16(n),
                  n == null || n.onExit(this.navigationDirection),
                  n == null || n.dismiss());
                var l = this.screensCache.get(e.screenId),
                  s = e.sessionId !== m || l == null;
                if (
                  (s && window.location.reload(),
                  o(
                    "WebBloksRenderDiagnostics",
                  ).isWebBloksRenderDiagnosticsInstalled() &&
                    l != null &&
                    l.options.isModal !== !0 &&
                    !this.$5 &&
                    o("WebBloksRenderDiagnostics").reportWebBloksNewDocument(
                      l,
                      l.appId,
                      "back_forward",
                    ),
                  (this.currentScreenPointer = babelHelpers.extends(
                    {},
                    e.screenPointer,
                  )),
                  this.notifyChanged(),
                  this.$15(this.getCurrentScreen()) || this.$17(),
                  this.pendingCloses.length > 0)
                ) {
                  var u = this.pendingCloses.pop();
                  u && u();
                }
                if (this.pendingOpen && this.pendingCloses.length === 0) {
                  var c = this.pendingOpen;
                  ((this.pendingOpen = null), c());
                }
                if (!s) {
                  var d =
                    !this.currentScreenPointer.isModal &&
                    this.$4 === i &&
                    this.getCurrentScreen() === i;
                  this.$18(a && d ? "overlay_dismiss" : "navigation");
                }
                e.pageTitle != null &&
                  o("WebBloksSSRUtils").canUseDOM &&
                  (document.title = e.pageTitle);
              }
            }
          }),
          (n.open = function (t, n, r) {
            var e = this;
            if (
              (r === void 0 && (r = !1),
              this.objectSet.globalSheetManager.isOpeningGlobalSheet())
            ) {
              this.$20(t);
              return;
            }
            this.$21("open", function () {
              if ((e.$22(t, n, r), r === !0)) {
                var o = e.getCurrentScreen();
                o != null && o.getIsOverlay() !== !0 && (e.$4 = o);
              } else e.$18("navigation");
            });
          }),
          (n.$20 = function (t) {
            var e = this,
              n = function () {
                e.objectSet.globalSheetManager.getSheet() == null &&
                  (e.popAllModals(), e.objectSet.globalSheetManager.open(t));
              };
            if (!this.disableHistoryStack && this.pendingCloses.length > 0) {
              var r = this.pendingOpen;
              this.pendingOpen = function () {
                (r == null || r(), n());
              };
            } else n();
          }),
          (n.$22 = function (t, n, a) {
            var e = this;
            (a === void 0 && (a = !1), this.$1 && this.$16(this.$3));
            var i = this.getCurrentModalOrScreen();
            if (
              (i == null || i.onExit("forward"),
              (this.navigationDirection = "forward"),
              t.options.isModal === !0)
            ) {
              this.addPendingHistoryEntry();
              var l = this.currentScreenPointer,
                s = l.modalIndex,
                u = l.stackIndex,
                c = this.$23(t, u);
              (this.modals.splice(s + 1),
                this.modals.push(c),
                this.$24({ isModal: !0, modalIndex: this.modals.length - 1 }),
                t.options.deferHistoryEntry === !0 &&
                !this.disableHistoryStack &&
                a !== !0
                  ? (this.$6 = t)
                  : this.$25(t, a),
                this.notifyChanged());
              return;
            }
            a !== !0 &&
              o("WebBloksNavigationCounter").incrementWebBloksNavigationCount(
                t,
              );
            var d = this.getModalCount();
            if (d > 0) {
              (i == null || i.clearDismissCallback(),
                (this.$5 = !0),
                this.$21("close", function () {
                  e.$26("close");
                }),
                this.open(t, n, a));
              return;
            }
            if (
              ((this.$5 = !1),
              o(
                "WebBloksRenderDiagnostics",
              ).isWebBloksRenderDiagnosticsInstalled() &&
                (a !== !0 && this.getScreenCount() !== 0
                  ? o("WebBloksRenderDiagnostics").reportWebBloksNewDocument(
                      t,
                      t.appId,
                      "push",
                    )
                  : o("WebBloksRenderDiagnostics").reportWebBloksInitialScreen(
                      t,
                      t.appId,
                    )),
              n === !0)
            ) {
              var m = this.$27();
              if (m != null) {
                var p = this.getCurrentScreen();
                (p != null &&
                  r("justknobx")._("7554") &&
                  t.inheritContainerForPush(p),
                  this.$28(t, m));
              } else this.$29(t);
            } else this.$29(t);
            (this.$25(t, a), this.notifyChanged(), this.$15(t) || this.$30());
          }),
          (n.close = function (t, n, r) {
            var e = this;
            ((this.$5 = !1),
              this.$21("close", function () {
                e.$26(t, n, r);
              }));
          }),
          (n.$26 = function (t, n, r) {
            var e = this.currentScreenPointer.isModal,
              a = this.$27();
            if (a == null)
              throw new (o("WebBloksErrors").WebBloksError)(
                "Tried closing a screen when there are no modals or stacks",
              );
            this.navigationDirection = "back";
            var i = e && this.$6 != null && this.$6 === this.getCurrentModal();
            if (i && (t === "close" || t === "pop")) {
              this.$31();
              return;
            }
            var l = 0;
            switch (t) {
              case "close":
                if (e)
                  (this.$32("modal"), (l = this.getModalCount()), this.$33());
                else {
                  this.$32("screen");
                  var s = this.currentScreenPointer.screenIndex;
                  ((l = s + 1), this.$34());
                }
                break;
              case "pop": {
                (e
                  ? (this.$32("modal"),
                    this.$24({
                      modalIndex: this.currentScreenPointer.modalIndex - 1,
                    }))
                  : (this.$32("screen"),
                    this.$24({
                      screenIndex: this.currentScreenPointer.screenIndex - 1,
                    })),
                  (l = 1));
                break;
              }
              case "pop_to_screen": {
                this.$32("screen");
                for (
                  var u = this.currentScreenPointer.screenIndex, c = !1;
                  !c && u >= 0;
                ) {
                  var d = this.screensCache.get(a[u]),
                    m = d == null ? void 0 : d.screenId;
                  m !== n ? (u--, l++) : ((c = !0), r === !0 && (u--, l++));
                }
                if (!c)
                  throw new (o("WebBloksErrors").WebBloksError)(
                    "Tried popping to a screenId that does not exist in the current stack",
                  );
                this.$24({ screenIndex: u });
                break;
              }
              case "close_all": {
                (e
                  ? (this.$32("modal"),
                    (l = this.getModalCount() + this.getScreenCount()))
                  : (this.$32("screen"), (l = this.getScreenCount())),
                  this.$35());
                break;
              }
            }
            (!e &&
              (t === "pop" || t === "pop_to_screen") &&
              this.currentScreenPointer.screenIndex === -1 &&
              this.$34(),
              e &&
                t === "pop" &&
                this.currentScreenPointer.modalIndex === -1 &&
                this.$33(),
              i && ((this.$6 = null), (l -= 1)),
              this.$36(l));
          }),
          (n.tryPopToMatchingScreen = function (t) {
            if (!this.disableHistoryStack) return !1;
            for (
              var e = this.currentScreenPointer, n = e.stackIndex;
              n >= 0;
              n--
            )
              for (
                var r = this.screenStacks[n],
                  o = n === e.stackIndex ? e.screenIndex : r.length - 1,
                  a = o;
                a >= 0;
                a--
              ) {
                var i = this.screensCache.get(r[a]);
                if (!(i == null || !t(i)))
                  return (
                    (e.isModal || n !== e.stackIndex || a !== e.screenIndex) &&
                      ((this.navigationDirection = "back"),
                      this.$32(e.isModal ? "modal" : "screen"),
                      this.$24({
                        isModal: !1,
                        modalIndex: -1,
                        screenIndex: a,
                        stackIndex: n,
                      }),
                      this.$36(0)),
                    !0
                  );
              }
            return !1;
          }),
          (n.$36 = function (t) {
            if (
              o(
                "WebBloksRenderDiagnostics",
              ).isWebBloksRenderDiagnosticsInstalled()
            ) {
              var e = this.getCurrentScreen();
              e != null &&
                !this.$5 &&
                o("WebBloksRenderDiagnostics").reportWebBloksNewDocument(
                  e,
                  e.appId,
                  "close",
                );
            }
            (this.$37(t), this.notifyChanged());
          }),
          (n.$31 = function () {
            var e = this.getCurrentModal();
            if (
              ((this.$6 = null),
              e == null || e.onExit("back"),
              e == null || e.dismiss(),
              (this.currentScreenPointer = babelHelpers.extends(
                {},
                this.currentScreenPointer,
                { isModal: !1, modalIndex: -1 },
              )),
              this.notifyChanged(),
              this.pendingCloses.length > 0)
            ) {
              var t = this.pendingCloses.pop();
              t && t();
            }
            if (this.pendingOpen && this.pendingCloses.length === 0) {
              var n = this.pendingOpen;
              ((this.pendingOpen = null), n());
            }
          }),
          (n.getVisibleScreens = function () {
            var e,
              t = [],
              n = !1,
              r = this.getCurrentScreen();
            r != null && (t.push(r), r.getIsOverlay() !== !0 && (n = !0));
            for (
              var o = this.currentScreenPointer.stackIndex - 1;
              o > -1 && !n;
            ) {
              var a = this.screenStacks[o],
                i = a[a.length - 1],
                l = this.screensCache.get(i);
              (l != null && (t.push(l), l.getIsOverlay() !== !0 && (n = !0)),
                o--);
            }
            return {
              screens: t.reverse(),
              modal:
                (e = this.objectSet.globalSheetManager.getSheet()) != null
                  ? e
                  : this.getCurrentModal(),
            };
          }),
          (n.notifyChanged = function () {
            if (this.$1) {
              var e = this.getCurrentScreen();
              e != null && e.getIsOverlay() !== !0 && (this.$3 = e);
            }
            this.screenChangeListener.emit(this.getVisibleScreens());
          }),
          (n.destroy = function () {
            (this.$38(),
              (this.$3 = null),
              (this.$4 = null),
              (this.$6 = null),
              window.removeEventListener("popstate", this.$12),
              window.removeEventListener("visibilitychange", this.$19),
              this.$35(),
              this.enableCometRouter ||
                (this.screensCache.forEach(function (e) {
                  return e.destroy();
                }),
                this.screensCache.clear()));
          }),
          (n.refresh = function () {
            var e,
              t =
                (e = this.screenStacks[this.currentScreenPointer.stackIndex]) ==
                null
                  ? void 0
                  : e[this.currentScreenPointer.screenIndex],
              n = this.screensCache.get(t);
            if (n != null) {
              var r = n.appId,
                a = n.options,
                i = n.params,
                l = n.uri,
                s =
                  l != null
                    ? o("WebBloksScreen").WebBloksScreen.fromURI(
                        n.objectSet,
                        l,
                        r,
                        i,
                        a,
                      )
                    : r != null
                      ? o("WebBloksScreen").WebBloksScreen.fromAppId(
                          n.objectSet,
                          r,
                          i,
                          a,
                        )
                      : null;
              if (s) {
                this.push(s, !0);
                return;
              }
            }
          }),
          (n.replaceState = function (t) {
            if (!this.disableHistoryStack) {
              this.$39();
              var e = history.state;
              e.uri !== t && window.history.replaceState(e, "", t);
            }
          }),
          (n.replaceStateAndSyncUri = function (t) {
            if (!this.disableHistoryStack) {
              this.$39();
              var e = history.state;
              (e == null ? void 0 : e.uri) !== t &&
                (window.history.replaceState(
                  babelHelpers.extends({}, e != null ? e : {}, { uri: t }),
                  "",
                  t,
                ),
                this.$18("url_swap"));
            }
          }),
          (n.replacePageTitle = function (t) {
            if (!this.disableHistoryStack) {
              this.$39();
              var e = history.state;
              e.pageTitle !== t &&
                o("WebBloksSSRUtils").canUseDOM &&
                (document.title = t);
            }
          }),
          (n.attachNavigationListeners = function () {
            this.disableHistoryStack ||
              this.enableCometRouter ||
              (window.addEventListener("popstate", this.$12),
              window.addEventListener("visibilitychange", this.$19));
          }),
          (n.attachAndTriggerPopStateHandler = function () {
            this.disableHistoryStack ||
              (window.addEventListener("popstate", this.$12),
              window.addEventListener("visibilitychange", this.$19),
              this.$13(window.history.state));
          }),
          (n.isAwaitingHistoryEntry = function (t) {
            return this.$6 != null && this.$6 === t;
          }),
          (n.addPendingHistoryEntry = function () {
            var e = this.$6;
            return e == null || e !== this.getCurrentModal()
              ? !1
              : ((this.$6 = null), this.$25(e, !1), !0);
          }),
          (n.push = function (t, n) {
            this.open(t, !0, n);
          }),
          (n.pop = function () {
            this.close("pop");
          }),
          (n.popAllModals = function () {
            this.getModalCount() > 0 && this.close("close");
          }),
          (n.getModalCount = function () {
            return this.currentScreenPointer.isModal
              ? this.currentScreenPointer.modalIndex + 1
              : 0;
          }),
          (n.getScreenCount = function (t) {
            t === void 0 && (t = !1);
            var e = this.currentScreenPointer,
              n = e.screenIndex,
              r = e.stackIndex;
            if (r < 0) return 0;
            var o = n + 1;
            if (t) return o;
            var a = this.screenStacks.slice(0, r).reduce(function (e, t) {
              return e + t.length;
            }, 0);
            return o + a;
          }),
          (n.getCurrentScreen = function () {
            var e = this.currentScreenPointer,
              t = e.screenIndex,
              n = e.stackIndex;
            if (n < 0 || t < 0) return null;
            var r = this.screenStacks[n];
            if (r == null) return null;
            var o = r[t];
            return this.screensCache.get(o);
          }),
          (n.getCurrentModal = function () {
            var e = this.currentScreenPointer,
              t = e.isModal,
              n = e.modalIndex;
            if (!t || n < 0) return null;
            var r = this.modals[n];
            return this.screensCache.get(r);
          }),
          (n.getCurrentModalOrScreen = function () {
            var e;
            return (e = this.getCurrentModal()) != null
              ? e
              : this.getCurrentScreen();
          }),
          (n.getNavigationDirection = function () {
            return this.navigationDirection;
          }),
          (n.$27 = function () {
            if (this.currentScreenPointer.isModal === !0) return this.modals;
            var e = this.currentScreenPointer.stackIndex;
            return e != null ? this.screenStacks[e] : null;
          }),
          (n.$18 = function (t) {
            var e = this.objectSet.environment,
              n = t === "navigation";
            if (!n) {
              var r = this.pendingOpen != null || this.pendingCloses.length > 0;
              if (!e.enableSameControllerReporting || r) return;
            }
            var o = this.getCurrentScreen(),
              a =
                (o == null ? void 0 : o.getIsOverlay()) === !0
                  ? this.getVisibleScreens().screens.find(function (e) {
                      return e.getIsOverlay() !== !0;
                    })
                  : o;
            if (a != null) {
              var i = a !== this.$4;
              if (
                !(!i && n) &&
                !(
                  t === "overlay_dismiss" &&
                  this.getCurrentModalOrScreen() !== a
                )
              ) {
                this.$4 = a;
                var l = a.controllerName;
                if (l != null) {
                  var s;
                  (s = e.controllerNavigationLogger) == null ||
                    s.setCurrentController(l, i ? "navigation" : t);
                }
              }
            }
          }),
          (n.$28 = function (t, n) {
            var e = this.currentScreenPointer,
              r = e.screenIndex,
              o = e.stackIndex,
              a = n.splice(r + 1);
            this.$40(a);
            var i = this.screenStacks.splice(o + 1);
            for (var l of i) this.$40(l);
            var s = this.modals.splice(0);
            (this.$40(s),
              n.push(this.$23(t, o)),
              this.$24({ screenIndex: r + 1 }));
          }),
          (n.$29 = function (t) {
            var e = this.currentScreenPointer,
              n = e.screenIndex,
              r = e.stackIndex,
              o = this.screenStacks[r];
            if (o != null) {
              var a = o.splice(n + 1);
              this.$40(a);
            }
            var i = this.screenStacks.splice(r + 1);
            for (var l of i) this.$40(l);
            var s = this.modals.splice(0);
            (this.$40(s),
              this.screenStacks.push([this.$23(t, r + 1)]),
              this.$24({ stackIndex: r + 1, screenIndex: 0, isModal: !1 }));
          }),
          (n.$40 = function (t) {
            for (var e of t) {
              var n = this.screensCache.get(e);
              (n != null && n.destroy(), this.screensCache.delete(e));
            }
          }),
          (n.$32 = function (t) {
            if (this.disableHistoryStack) {
              var e;
              if (
                (t === "screen"
                  ? (e = this.getCurrentScreen())
                  : (e = this.getCurrentModal()),
                e == null)
              )
                throw new (o("WebBloksErrors").WebBloksError)(
                  "Unexpected null " + t + " while executing onExit callback",
                );
              (e.onExit("back"), e.dismiss());
            }
          }),
          (n.$14 = function (t) {
            var e = this.currentScreenPointer,
              n = babelHelpers.extends({}, e, t);
            return e.isModal && !n.isModal
              ? "back"
              : !e.isModal && n.isModal
                ? "forward"
                : e.isModal && n.isModal
                  ? n.modalIndex > e.modalIndex
                    ? "forward"
                    : "back"
                  : n.stackIndex !== e.stackIndex
                    ? n.stackIndex > e.stackIndex
                      ? "forward"
                      : "back"
                    : n.screenIndex > e.screenIndex
                      ? "forward"
                      : "back";
          }),
          (n.$24 = function (t) {
            var e = this.$14(t);
            (e === "back" && !this.disableHistoryStack) ||
              (this.currentScreenPointer = babelHelpers.extends(
                {},
                this.currentScreenPointer,
                t,
              ));
          }),
          (n.$33 = function () {
            this.$24({ isModal: !1, modalIndex: -1 });
          }),
          (n.$34 = function () {
            var e = this.currentScreenPointer.stackIndex;
            e === 0
              ? this.$24({
                  stackIndex: -1,
                  screenIndex: -1,
                  isModal: !1,
                  modalIndex: -1,
                })
              : this.$24({
                  stackIndex: e - 1,
                  screenIndex: this.screenStacks[e - 1].length - 1,
                });
          }),
          (n.$35 = function () {
            this.$24({
              stackIndex: -1,
              screenIndex: -1,
              isModal: !1,
              modalIndex: -1,
            });
          }),
          (n.$15 = function (t) {
            var e;
            return !this.$1 || t == null
              ? !0
              : ((e = t.options) == null ? void 0 : e.isModal) === !0 ||
                  t.getIsOverlay() === !0;
          }),
          (n.$16 = function (t) {
            !o("WebBloksSSRUtils").canUseDOM ||
              !this.$1 ||
              (t != null && (t.savedScrollY = window.scrollY));
          }),
          (n.$38 = function () {
            this.$2 != null &&
              (window.cancelAnimationFrame(this.$2), (this.$2 = null));
          }),
          (n.$17 = function () {
            var e = this;
            !this.$1 ||
              !o("WebBloksSSRUtils").canUseDOM ||
              (this.$38(),
              (this.$2 = window.requestAnimationFrame(function () {
                ((e.$2 = null), e.$41());
              })));
          }),
          (n.$30 = function () {
            var e = this;
            if (!(!this.$1 || !o("WebBloksSSRUtils").canUseDOM)) {
              var t = this.getCurrentScreen();
              (t != null && (t.savedScrollY = 0),
                this.$38(),
                (this.$2 = window.requestAnimationFrame(function () {
                  ((e.$2 = null), e.$42());
                })));
            }
          }),
          (n.$41 = function () {
            var e;
            if (
              !(
                !o("WebBloksSSRUtils").canUseDOM ||
                this.$15(this.getCurrentScreen())
              )
            ) {
              var t = this.getCurrentScreen();
              this.$43(
                (e = t == null ? void 0 : t.savedScrollY) != null ? e : 0,
              );
            }
          }),
          (n.$42 = function () {
            var e = this.getCurrentScreen();
            !o("WebBloksSSRUtils").canUseDOM || this.$15(e) || this.$43(0);
          }),
          (n.$43 = function (t) {
            window.scrollTo(0, Math.max(t, 1));
          }),
          (n.$25 = function (n, r) {
            var t;
            if (!this.disableHistoryStack) {
              this.$39();
              var a = this.$7;
              this.$7 = !1;
              var i = n.uri != null ? n.uri : "#",
                l = null;
              o("WebBloksSSRUtils").canUseDOM && (l = document.title);
              var s = {
                uri: i,
                pageTitle: l,
                screenId: this.$23(n, this.currentScreenPointer.stackIndex),
                appId: n.appId,
                isWebBloks: !0,
                sessionId: m,
                screenPointer: babelHelpers.extends(
                  {},
                  this.currentScreenPointer,
                ),
                key: (t = window.history.state) == null ? void 0 : t.key,
              };
              if (r && a && e()) {
                ((this.$8 = s), (this.$9 = window.location.href));
                return;
              }
              r
                ? window.history.replaceState(s, "", i)
                : window.history.pushState(s, "", i);
            }
          }),
          (n.$37 = function (t) {
            this.disableHistoryStack || c(t, this.$10, this.$11);
          }),
          (n.$39 = function () {
            var e = this.$8;
            if (e != null) {
              this.$8 = null;
              var t =
                window.location.href === this.$9 ? e.uri : window.location.href;
              window.history.replaceState(e, "", t);
            }
          }),
          (n.$23 = function (t, n) {
            var e = t.options.isModal === !0 ? "modal" : "stack_" + n,
              r = e + ":" + t.screenId;
            return (
              (t.screenIdWithStackIndex = r),
              this.screensCache.has(r) || this.screensCache.set(r, t),
              r
            );
          }),
          (n.$21 = function (t, n) {
            if (this.disableHistoryStack) {
              n();
              return;
            }
            if (t === "open") {
              this.pendingCloses.length ? (this.pendingOpen = n) : n();
              return;
            }
            if (t === "close") {
              ((this.pendingOpen = null),
                this.pendingCloses.length > 0
                  ? this.pendingCloses.push(n)
                  : (this.pendingCloses.push(null), n()));
              return;
            }
          }),
          t
        );
      })();
    ((l.goBackInBrowserHistory = c), (l.NavigationManagerV2 = p));
  },
  98,
);
