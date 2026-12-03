__d(
  "WAWebHandleBotProfileNotification",
  [
    "WALogger",
    "WAWap",
    "WAWapJid",
    "WAWebHatchLinkedStatusManager",
    "WAWebInitializeBots",
    "WAWebReconcileBotSupportFields",
    "WAWebShouldRefreshHatchLinkedStatus",
    "WAWebSyncBotSupportFields",
    "WAWebWidFactory",
    "getErrorSafe",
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
      f = "fb:update",
      g = "update",
      h = "bot_profile";
    function y(e, t, n) {
      return o("WAWap").wap("ack", {
        id: o("WAWap").CUSTOM_STRING(e),
        to: t instanceof o("WAWapJid").WapJid ? t : o("WAWap").CUSTOM_STRING(t),
        class: "notification",
        type: o("WAWap").CUSTOM_STRING(n),
      });
    }
    function C() {
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[BotProfileNotification] refreshing hatch linked status",
          ])),
      ),
        r("WAWebHatchLinkedStatusManager").fetchAndUpdateStatus());
    }
    function b(e, t) {
      o("WAWebShouldRefreshHatchLinkedStatus").shouldRefreshHatchLinkedStatus({
        category: e,
        wid: t,
      })
        ? C()
        : e != null &&
          e !== "" &&
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[BotProfileNotification] ignoring category: ",
                "",
              ])),
            e,
          );
    }
    function v(e) {
      try {
        var t = o("WAWebWidFactory").createWid(e);
        return t.isFbidBot() ? t : null;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotProfileNotification] invalid jid",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function S(e) {
      e != null &&
        o("WAWebSyncBotSupportFields")
          .syncBotSupportFields(e)
          .catch(function (e) {
            o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotProfileNotification] bot support sync failed: ",
                  "",
                ])),
              String(e),
            );
          });
    }
    async function R(e) {
      var t,
        n,
        r,
        a,
        i,
        l =
          (t = (n = e.attrs.id) == null ? void 0 : n.toString()) != null
            ? t
            : "",
        s = (r = e.attrs.from) != null ? r : "",
        u =
          (a = (i = e.attrs.type) == null ? void 0 : i.toString()) != null
            ? a
            : f;
      try {
        var c = e.content,
          C = !1;
        if (Array.isArray(c))
          for (var R of c) {
            var L;
            if (
              R.tag === g &&
              ((L = R.attrs) == null || (L = L.type) == null
                ? void 0
                : L.toString()) === h
            ) {
              var E,
                k,
                I,
                T,
                D =
                  (E = (k = R.attrs.jid) == null ? void 0 : k.toString()) !=
                  null
                    ? E
                    : "",
                x =
                  (I =
                    (T = R.attrs.category) == null ? void 0 : T.toString()) !=
                  null
                    ? I
                    : null;
              if (D !== "") {
                var $ = v(D);
                (b(x, $), S($));
              } else {
                C = !0;
                break;
              }
            }
          }
        C &&
          (o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[BotProfileNotification] pruned update, full bot sync",
              ])),
          ),
          o("WAWebInitializeBots")
            .initializeBots()
            .catch(function (e) {
              o("WALogger").WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[BotProfileNotification] full bot sync failed: ",
                    "",
                  ])),
                String(e),
              );
            }),
          o("WAWebReconcileBotSupportFields")
            .reconcileBotSupportFields()
            .catch(function (e) {
              o("WALogger").WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[BotProfileNotification] bot support reconcile failed: ",
                    "",
                  ])),
                String(e),
              );
            }));
      } catch (e) {
        o("WALogger").WARN(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[BotProfileNotification] error processing stanza: ",
              "",
            ])),
          String(e),
        );
      }
      return y(l, s, u);
    }
    l.handleBotProfileNotification = R;
  },
  98,
);
