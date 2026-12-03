__d(
  "WAWebNewsletterRepairMsgHistoryAction",
  [
    "WALogger",
    "WAPromiseDelays",
    "WARaceSignal",
    "WATimeUtils",
    "WAWebCommonNewsletterEnums",
    "WAWebMsgDataFromModel",
    "WAWebMsgModelFromData",
    "WAWebNewsletterDBUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterMsgHistoryUtils",
    "WAWebNewsletterPullMessagesFromServerAction",
    "WAWebNewsletterValidationUtils",
    "WAWebNewsletterViewModeUIUtils",
    "WAWebNoop",
    "WAWebStateUtils",
    "WAWebUpdateUnreadChatAction",
    "WAWebWid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "[news-msg-history][repairMsgHistory]",
      u = 1e3,
      c = 60 * 1e3,
      d = new Map();
    async function m(t) {
      var n,
        a = o("WAWebStateUtils").unproxy(t.chat);
      if (r("WAWebWid").isNewsletter(a.id)) {
        var i = (n = t.msgCollection) != null ? n : a.msgs;
        if (i === a.msgs) {
          if (i.repairMsgHistoryPromise != null)
            return i.repairMsgHistoryPromise;
          var l = a.newsletterMetadata;
          if (
            !(
              l == null ||
              l.membershipType ===
                o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Guest
            )
          ) {
            var c = i.sort().last();
            if (!(c == null || c.serverId == null) && _(t.catchUpTrigger)) {
              var m = o(
                  "WAWebNewsletterViewModeUIUtils",
                ).getHiddenMessageServerIdsForChat(a.id),
                g,
                h = function () {
                  return (
                    g != null ||
                      (g =
                        o(
                          "WAWebNewsletterGatingUtils",
                        ).isNewerPostsCatchUpEnabled() &&
                        o(
                          "WAWebNewsletterGatingUtils",
                        ).isUnreadDividerLikeChatsEnabled()),
                    g
                  );
                },
                y = new AbortController();
              try {
                var C;
                if (
                  (r("WARaceSignal")([y.signal, t.unmountSignal], function () {
                    return o("WAPromiseDelays")
                      .delayMs(u, y.signal)
                      .then(function () {
                        i.msgLoadState.isRepairingMsgHistory = !0;
                      })
                      .catch(r("WAWebNoop"));
                  }),
                  f(a, t))
                ) {
                  var b = await o("WAWebNewsletterPullMessagesFromServerAction")
                      .pullNewsletterMessagesFromServer(a, {
                        messageCount: 1,
                        resetUnreadCount: function () {
                          return !h();
                        },
                        shouldUpdateMsg: function (t) {
                          return (
                            t.serverId != null &&
                            t.serverId !== c.serverId &&
                            !m.has(t.serverId)
                          );
                        },
                      })
                      .catch(function (e) {
                        throw (d.delete(a.id.toString()), e);
                      }),
                    v = b[0];
                  if (v == null) return;
                }
                var S = i
                    .toArray()
                    .filter(function (e) {
                      var t;
                      return (
                        !e.id.fromMe ||
                        ((t = e.serverId) != null ? t : 0) <
                          o("WAWebNewsletterDBUtils")
                            .TEMPORARY_SERVER_ID_LOWER_BOUND
                      );
                    })
                    .map(o("WAWebMsgDataFromModel").msgDataFromMsgModel),
                  R = p(S);
                i.repairMsgHistoryPromise = o("WAWebNewsletterMsgHistoryUtils")
                  .fillMsgHistoryGaps({
                    jid: o(
                      "WAWebNewsletterValidationUtils",
                    ).toNewsletterJidOrThrow(a.id.toJid()),
                    msgs: S,
                    serverIdsToSkip: m,
                    countFillerAsUnread: function (t) {
                      var e;
                      return ((e = t.serverId) != null ? e : 0) > R && h();
                    },
                  })
                  .then(function (e) {
                    return e.map(
                      o("WAWebMsgModelFromData").msgModelFromMsgData,
                    );
                  });
                var L =
                  (C = await a.msgs.repairMsgHistoryPromise) != null ? C : [];
                g === !0 &&
                  (await o("WAWebUpdateUnreadChatAction").updateUnreadCountMD(
                    a,
                    0,
                    !1,
                  ));
                var E =
                  t.fetchLastMessage &&
                  t.catchUpTrigger == null &&
                  g === !0 &&
                  a.unreadCount > 0;
                if (S.length === L.length) {
                  E &&
                    a.trigger("msgs:history_repaired", {
                      insertedCount: 0,
                      placeUnreadDivider: E,
                    });
                  return;
                }
                var k = L.filter(function (e) {
                  return i.get(e.id) == null;
                }).length;
                (i.add(L, { silent: !0 }),
                  i.sort({ silent: !0 }),
                  a.trigger("msgs:history_repaired", {
                    insertedCount: k,
                    placeUnreadDivider: E,
                  }));
              } catch (t) {
                throw (
                  g === !0 &&
                    (await o("WAWebUpdateUnreadChatAction")
                      .updateUnreadCountMD(a, 0, !1)
                      .catch(function (t) {
                        o("WALogger")
                          .WARN(
                            e ||
                              (e = babelHelpers.taggedTemplateLiteralLoose([
                                "",
                                " unread count reload failed",
                              ])),
                            s,
                          )
                          .catching(r("getErrorSafe")(t));
                      })),
                  t
                );
              } finally {
                (y.abort(),
                  (i.msgLoadState.isRepairingMsgHistory = !1),
                  (i.repairMsgHistoryPromise = null));
              }
            }
          }
        }
      }
    }
    function p(e) {
      var t,
        n = e.at(-1),
        r = n == null ? void 0 : n.serverId,
        a = (t = e.at(-2)) == null ? void 0 : t.serverId;
      return r != null &&
        a != null &&
        (n == null ? void 0 : n.id.fromMe) !== !0 &&
        r - a <= o("WAWebNewsletterGatingUtils").getMaxMsgCountFromServer()
        ? a
        : 1 / 0;
    }
    function _(e) {
      return e == null &&
        o("WAWebNewsletterGatingUtils").isProactiveGapFillingEnabled()
        ? !0
        : o("WAWebNewsletterGatingUtils").isNewerPostsCatchUpEnabled();
    }
    function f(e, t) {
      var n = t.catchUpTrigger,
        r = t.fetchLastMessage;
      if (
        !r ||
        n != null ||
        o("WAWebNewsletterGatingUtils").isProactiveGapFillingEnabled()
      )
        return r;
      var a = e.id.toString(),
        i = o("WATimeUtils").unixTimeMs(),
        l = d.get(a);
      return l != null && i - l < c ? !1 : (d.set(a, i), !0);
    }
    l.repairNewsletterMsgHistory = m;
  },
  98,
);
