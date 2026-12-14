__d(
  "WAWebNotificationBanner",
  [
    "WAWebBaseNotificationBanner",
    "WAWebEmoji",
    "WAWebNotificationPermission",
    "WAWebURLUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
      function t(t) {
        var n = t.actions,
          a = t.alwaysHighlightMsg,
          i = t.body,
          l = t.contextMenuItems,
          s = t.data,
          u = t.doNotOpenChat,
          c = t.footer,
          d = t.icon,
          m = t.isReplyable,
          p = t.key,
          _ = t.msgId,
          f = t.onClick,
          g = t.onDismiss,
          h = t.onError,
          y = t.renotify,
          C = t.requireInteraction,
          b = t.showViaServiceWorker,
          v = t.silent,
          S = t.suppressBanner,
          R = t.tag,
          L = t.title,
          E = t.wid;
        return (
          e.call(this, {
            key: p,
            msgId: _,
            options: {
              actions: n,
              alwaysHighlightMsg: a,
              body: o("WAWebEmoji").EmojiUtil.normalizeAllEmojis(i),
              contextMenuItems: l,
              data: s,
              doNotOpenChat: u,
              footer: c,
              icon: r("WAWebURLUtils").relToAbs(d),
              isReplyable: m,
              notification: o(
                "WAWebNotificationPermission",
              ).getBrowserNotificationClass(),
              onClick: f,
              onDismiss: g,
              onError: h,
              renotify: y,
              requireInteraction: C,
              showViaServiceWorker: b,
              silent: v,
              suppressBanner: S,
              title: o("WAWebEmoji").EmojiUtil.normalizeAllEmojis(L),
            },
            tag: R,
            wid: E,
          }) || this
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(r("WAWebBaseNotificationBanner"));
    l.default = e;
  },
  98,
);
