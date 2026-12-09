__d(
  "WAWebChatCollection",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebBaseCollection",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebChatComparator",
    "WAWebChatGetters",
    "WAWebChatGroupUtils",
    "WAWebChatLockUpdateDailyStats",
    "WAWebChatModel",
    "WAWebDebounce",
    "WAWebIdleTaskRunner",
    "WAWebL10N",
    "WAWebLidMigrationUtils",
    "WAWebSocketConstants",
    "WAWebSocketModel",
    "cr:34803",
    "cr:34805",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = (e = n("cr:34805")) != null ? e : null,
      d = (s = n("cr:34803")) != null ? s : null,
      m = 1e3 * 60 * 30,
      p = (function (e) {
        function t() {
          var t;
          return (
            (t = e.call(this) || this),
            (t.notSpam = {}),
            (t.promises = { sendUnstarAll: null }),
            (t.$ChatCollectionImpl$p_1 = !1),
            (t.$ChatCollectionImpl$p_2 = !1),
            (t.$ChatCollectionImpl$p_4 = new Set()),
            (t.$ChatCollectionImpl$p_7 = function () {
              (d == null ? void 0 : d.deferSort(t)) !== !0 &&
                (c == null ? void 0 : c.deferSort(t)) !== !0 &&
                t.sort();
            }),
            (t.setIndexes = function () {
              t.forEach(function (e, t) {
                e.initialIndex = t;
              });
            }),
            o(
              "WAWebBizBroadcastProOnboardingStatus",
            ).bizBroadcastProNuxStateEmitter.on("change", function () {
              t.forEach(f);
            }),
            t.on("add", f),
            t.enableSortListener(),
            c == null || c.watchCollection(t),
            d == null || d.refreshListOnLockChange(t),
            t.listenTo(
              o("WAWebSocketModel").Socket,
              "change:stream",
              function () {
                o("WAWebSocketModel").Socket.stream ===
                  o("WAWebSocketConstants").SOCKET_STREAM.RESUMING &&
                  t.forEach(function (e) {
                    e.pendingMsgs = !1;
                  });
              },
            ),
            t.listenToOnce(t, "sort", r("WAWebDebounce")(t.setIndexes, 100)),
            t.$ChatCollectionImpl$p_5(),
            t.listenTo(
              t,
              "change:isLocked",
              r("WAWebDebounce")(function () {
                o("WAWebChatLockUpdateDailyStats").updateChatLockDailyStats({
                  totalFolderChatsCount: t.countWhere(function (e) {
                    return e.isLocked;
                  }),
                });
              }, 500),
            ),
            t
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.$ChatCollectionImpl$p_5 = function () {
            var e = this;
            (self.clearTimeout(this.$ChatCollectionImpl$p_3),
              (this.$ChatCollectionImpl$p_3 = self.setTimeout(function () {
                o("WAWebIdleTaskRunner").IdleCallbackTasks.enqueue(function () {
                  (e.$ChatCollectionImpl$p_6(), e.$ChatCollectionImpl$p_5());
                });
              }, m)));
          }),
          (n.$ChatCollectionImpl$p_6 = function () {
            var e = this;
            this.forEach(function (t) {
              var n = t.id;
              e.$ChatCollectionImpl$p_4.has(n) ||
                (o("WAWebIdleTaskRunner").IdleCallbackTasks.enqueue(
                  function () {
                    e.$ChatCollectionImpl$p_4.delete(n);
                    var t = e.get(n);
                    (t == null ? void 0 : t.active) === !1 &&
                      t.deregisterExpiredViewOnceBulkMessages(t.msgs);
                  },
                ),
                e.$ChatCollectionImpl$p_4.add(n));
            });
          }),
          (n.getUnreadCount = function () {
            return this.countWhere(function (e) {
              return e.showUnreadInTitle;
            });
          }),
          (n.add = function (n, a) {
            var t = this,
              i = e.prototype.add.call(this, n, a);
            return (
              !this.$ChatCollectionImpl$p_1 &&
                o("WAWebABProps").getABPropConfigValue("web_memlab_fixes_3") &&
                ((this.$ChatCollectionImpl$p_1 = !0),
                this.listenTo(r("WAWebL10N"), "locale_change", function () {
                  t.forEach(function (e) {
                    o("WAWebChatGroupUtils").updateTitle(e);
                  });
                })),
              i
            );
          }),
          (n.enableSortListener = function (t) {
            var e;
            if (!this.$ChatCollectionImpl$p_2) {
              for (var n of [
                "change:t",
                "change:pin",
                "change:id",
                "change:isLocked",
                "change:endOfHistoryTransferType",
                "change:isParentGroup",
                "change:msgs",
                "change:createdLocally",
                "change:chatViewMode",
                "change:msgsLength",
                "change:previewActivityVersion",
                "change:bbProEntrypointEnabled",
              ])
                this.listenTo(this, n, this.$ChatCollectionImpl$p_7);
              ((e = c != null ? c : d) == null ||
                e.noteSortListenerAttached(this),
                t === !0 && this.sort(),
                (this.$ChatCollectionImpl$p_2 = !0));
            }
          }),
          (n.disableSortListener = function () {
            if (this.$ChatCollectionImpl$p_2) {
              var e;
              (this.stopListening(null, null, this.$ChatCollectionImpl$p_7),
                (e = c != null ? c : d) == null ||
                  e.noteSortListenerDetached(this),
                (this.$ChatCollectionImpl$p_2 = !1));
            }
          }),
          (n.getActive = function () {
            var e = this.filter(function (e) {
              return e.active;
            });
            return (
              e.length > 1 &&
                o("WALogger")
                  .ERROR(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "ChatCollection:getActive more than one active chat",
                      ])),
                  )
                  .sendLogs("more-than-one-active-chat-in-chat-collection"),
              e[0]
            );
          }),
          (n.getChatByAccountLid = function (t) {
            var e = this.get(t);
            if (e) return e;
            var n = o("WAWebLidMigrationUtils").toPn(t);
            if (n == null) return null;
            var r = this.get(n);
            return t.equals(r == null ? void 0 : r.accountLid) ? r : null;
          }),
          (n.getLatestChatForWid = function (t) {
            var e = o("WAWebLidMigrationUtils").shouldHaveAccountLid(t)
              ? o("WAWebLidMigrationUtils").toLid(t)
              : null;
            return e != null ? _.getChatByAccountLid(e) : _.get(t);
          }),
          (n.delete = function () {
            (e.prototype.delete.call(this),
              this.listenToOnce(
                this,
                "sort",
                r("WAWebDebounce")(this.setIndexes, 100),
              ));
          }),
          t
        );
      })(o("WAWebBaseCollection").BaseCollection);
    ((p.model = o("WAWebChatModel").Chat),
      (p.comparator = r("WAWebChatComparator")));
    var _ = new p();
    function f(e) {
      if (o("WAWebChatGetters").getIsBroadcast(e)) {
        var t = o(
            "WAWebBizBroadcastProOnboardingStatus",
          ).getBizBroadcastProNuxOnboardingStatus(),
          n = o(
            "WAWebBizBroadcastDeviceCapabilityCommon",
          ).isBizBroadcastProEntrypointEnabledForStatus(t);
        e.bbProEntrypointEnabled !== n && (e.bbProEntrypointEnabled = n);
      }
    }
    ((l.ChatCollectionImpl = p), (l.ChatCollection = _));
  },
  98,
);
