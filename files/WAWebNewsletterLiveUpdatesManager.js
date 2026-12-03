__d(
  "WAWebNewsletterLiveUpdatesManager",
  [
    "WAAbortError",
    "WALogger",
    "WAWebCmd",
    "WAWebNewsletterCollection",
    "WAWebNewsletterDBUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterMetadataGetters",
    "WAWebNewsletterPullMessagesFromServerAction",
    "WAWebNewsletterRepairMsgHistoryAction",
    "WAWebNewsletterSubscribeToLiveUpdatesAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = (function () {
        function t() {
          var e = this;
          ((this.$3 = 0),
            (this.$4 = new AbortController()),
            (this.$5 = 0),
            (this.$6 = 0),
            (this.$10 = function () {
              var t =
                  e.$2 != null
                    ? r("WAWebNewsletterCollection").get(e.$2)
                    : null,
                n = t == null ? void 0 : t.newsletterMetadata;
              if (
                !(
                  t == null ||
                  n == null ||
                  o(
                    "WAWebNewsletterMetadataGetters",
                  ).getIsSuspendedOrTerminated(n)
                )
              ) {
                if (
                  (o(
                    "WAWebNewsletterGatingUtils",
                  ).isNewerPostsCatchUpEnabled() && e.subscribe(t.id),
                  !n.iAmGuest())
                ) {
                  e.$12(t, "reconnect");
                  return;
                }
                var a = m(t);
                a != null &&
                  o(
                    "WAWebNewsletterGatingUtils",
                  ).isNewerPostsCatchUpEnabled() &&
                  e.$13(
                    t,
                    a,
                    o("WAWebNewsletterGatingUtils").getMaxMsgCountFromServer(),
                  );
              }
            }));
        }
        var n = t.prototype;
        return (
          (n.$7 = async function (n) {
            var t = await o(
              "WAWebNewsletterSubscribeToLiveUpdatesAction",
            ).subscribeToLiveUpdates(n);
            if (t == null) {
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[LiveUpdatesManager] Failed to subscribe to live updates",
                  ])),
              );
              return;
            }
            return t.duration;
          }),
          (n.$8 = function (t, n, r) {
            var e = this;
            (self.clearTimeout(this.$1),
              (this.$1 = self.setTimeout(async function () {
                var n = await e.$7(t);
                if (n != null && e.$9(r)) return e.$8(t, n, r);
              }, n)));
          }),
          (n.subscribe = async function (t) {
            (this.unsubscribe(),
              (this.$2 = t),
              o("WAWebCmd").Cmd.on(
                "offline_delivery_end_from_bridge",
                this.$10,
              ));
            var e = this.$3,
              n = await this.$7(t);
            n != null && this.$9(e) && this.$8(t, n, e);
          }),
          (n.unsubscribe = function () {
            (this.$3++,
              (this.$2 = null),
              self.clearTimeout(this.$1),
              o("WAWebCmd").Cmd.off(
                "offline_delivery_end_from_bridge",
                this.$10,
              ),
              this.$4.abort(),
              (this.$4 = new AbortController()),
              (this.$5 = 0),
              (this.$6 = 0));
          }),
          (n.catchUpPostsNamedByLiveUpdate = function (t, n) {
            var e,
              o = this,
              a =
                ((e = this.$2) == null ? void 0 : e.equals(t)) === !0
                  ? r("WAWebNewsletterCollection").get(t)
                  : null,
              i = a != null ? m(a) : null,
              l = Math.max.apply(Math, n);
            a == null ||
              i == null ||
              l <= i ||
              l <= this.$5 ||
              a.msgs.repairMsgHistoryPromise != null ||
              ((this.$5 = l),
              this.$11(a, i, l, function () {
                var e;
                o.$5 === l &&
                  o.$6 !== l &&
                  ((e = m(a)) != null ? e : 0) < l &&
                  ((o.$6 = l), (o.$5 = 0));
              }));
          }),
          (n.$11 = function (t, n, r, a) {
            var e;
            if (
              ((e = t.newsletterMetadata) == null ? void 0 : e.iAmGuest()) !==
              !0
            ) {
              this.$12(t, "liveUpdate", a);
              return;
            }
            o("WAWebNewsletterGatingUtils").isNewerPostsCatchUpEnabled() &&
              this.$13(t, n, r - n).finally(a);
          }),
          (n.$13 = function (t, n, a) {
            return o("WAWebNewsletterPullMessagesFromServerAction")
              .pullNewsletterMessagesFromServer(t, {
                cursor: { after: n },
                messageCount: Math.min(
                  a,
                  o("WAWebNewsletterGatingUtils").getMaxMsgCountFromServer(),
                ),
                signal: this.$4.signal,
              })
              .catch(function (e) {
                e instanceof o("WAAbortError").AbortError ||
                  o("WALogger")
                    .WARN(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "[LiveUpdatesManager] guest fetch failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e));
              });
          }),
          (n.$12 = function (t, n, a) {
            var e;
            (e = o(
              "WAWebNewsletterRepairMsgHistoryAction",
            ).repairNewsletterMsgHistory({
              chat: t,
              msgCollection: t.msgs,
              unmountSignal: this.$4.signal,
              fetchLastMessage: !0,
              catchUpTrigger: n,
            })) == null ||
              e
                .catch(function (e) {
                  o("WALogger")
                    .WARN(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "[LiveUpdatesManager] catch-up fetch failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e));
                })
                .finally(function () {
                  return a == null ? void 0 : a();
                });
          }),
          (n.$9 = function (t) {
            return (
              t === this.$3 ||
              !o("WAWebNewsletterGatingUtils").isNewerPostsCatchUpEnabled()
            );
          }),
          t
        );
      })(),
      d = new c();
    function m(e) {
      var t;
      return (t = e.msgs.toArray().findLast(function (e) {
        return (
          e.serverId != null &&
          e.serverId <
            o("WAWebNewsletterDBUtils").TEMPORARY_SERVER_ID_LOWER_BOUND
        );
      })) == null
        ? void 0
        : t.serverId;
    }
    l.LiveUpdatesManager = d;
  },
  98,
);
