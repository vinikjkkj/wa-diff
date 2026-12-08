__d(
  "WAWebHatchShoppingSource",
  [
    "WAWebBotUtils",
    "WAWebHatchJsonReaders",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchVmConnection",
    "WAWebMsgCasts",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebUserPrefsMeUser",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = s.useEffect,
      c = s.useState;
    function d(e) {
      var t,
        n,
        a = o("WAWebMsgCollection").MsgCollection.get(e);
      if (
        a == null ||
        e.fromMe ||
        !o("WAWebBotUtils").isHatchBot(e.remote) ||
        o("WAWebMsgGetters").getIsForwarded(a) ||
        o("WAWebMsgGetters").getForwardedAiBotMessageInfo(a) != null
      )
        return null;
      var i = o("WAWebMsgGetters").getUnifiedResponse(
          o("WAWebMsgCasts").castToRichResponseMsg(a),
        ),
        l = i == null ? void 0 : i.passthrough_payload;
      if (
        l == null ||
        !("jarvis_envelope" in l) ||
        l.envelope_schema_version !== "1"
      )
        return null;
      var s;
      try {
        s = JSON.parse(l.jarvis_envelope);
      } catch (e) {
        return null;
      }
      var u = o("WAWebHatchJsonReaders").readObject(s, "stream_event_row"),
        c = o("WAWebUserPrefsMeUser").getMaybeMeLidUser(),
        d = r(
          "WAWebHatchLinkedStatusManager",
        ).getLastConfirmedLinkedStatusState();
      if (i == null || c == null || d === "unlinked") return null;
      var m = o("WAWebHatchJsonReaders").readField(u, "session_id");
      return {
        accountKey: c,
        vmKey:
          d === "linked"
            ? (t = r("WAWebHatchLinkedStatusManager").getLinkedStatus()) == null
              ? void 0
              : t.channelFbid
            : null,
        generation: o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        isThread: o("WAWebHatchJsonReaders").readBool(u, "is_thread") === !0,
        sessionId:
          m == null
            ? null
            : (n = o("WAWebHatchJsonReaders").readString(u, "session_id")) !=
                null
              ? n
              : "",
        source: i,
      };
    }
    function m(e) {
      return p(d(e));
    }
    function p(e) {
      var t = e == null ? void 0 : e.vmKey;
      return e != null && t != null && t !== ""
        ? babelHelpers.extends({}, e, { vmKey: t })
        : null;
    }
    function _(e, t) {
      return (
        e.source === t.source &&
        e.accountKey === t.accountKey &&
        e.generation === t.generation &&
        e.isThread === t.isThread &&
        e.sessionId === t.sessionId
      );
    }
    function f(e, t) {
      var n = m(e);
      return n != null && _(n, t) && n.vmKey === t.vmKey;
    }
    function g(e, t) {
      var n,
        o,
        a = (n = (o = p(t)) == null ? void 0 : o.vmKey) != null ? n : null,
        i = !1,
        l = function (t) {
          var e;
          (a != null ||
            (a = (e = t == null ? void 0 : t.vmKey) != null ? e : null),
            i || (i = t == null || a !== t.vmKey));
        },
        s = function () {
          if (i) return !1;
          var n = d(e);
          if (n == null || !_(n, t)) return ((i = !0), !1);
          var o = p(n);
          return o == null && a == null
            ? r(
                "WAWebHatchLinkedStatusManager",
              ).getLastConfirmedLinkedStatusState() == null
            : (l(o), !i);
        };
      return { isCurrent: s, observeSource: l };
    }
    function h(e, t, n) {
      var o = p(t),
        a = null,
        i = !1,
        l = function () {
          if (!i) {
            var r = d(e),
              l = a != null ? a : o;
            r == null || !_(r, t) || (l != null && r.vmKey !== l.vmKey)
              ? ((i = !0), n(null))
              : a == null && ((a = p(r)), a != null && n(a));
          }
        },
        s = r("WAWebHatchLinkedStatusManager"),
        u = s.subscribeToLinkedStatus(l);
      return (
        l(),
        !i &&
          a == null &&
          (s.getLastConfirmedLinkedStatusState() === "linked"
            ? s.fetchAndUpdateStatus()
            : s.fetchConfirmedLinkedStatusStateIfUnknown({
                ignoreStoredState: !0,
              })),
        u
      );
    }
    function y(e, t, n) {
      var r = c(function () {
          return { origin: t, source: p(t) };
        }),
        o = r[0],
        a = r[1];
      return (
        u(
          function () {
            if (t != null)
              return h(e, t, function (e) {
                (n == null || n(e),
                  a(function (n) {
                    var r;
                    return n.origin === t &&
                      ((r = n.source) == null ? void 0 : r.vmKey) ===
                        (e == null ? void 0 : e.vmKey)
                      ? n
                      : { origin: t, source: e };
                  }));
              });
          },
          [e, n, t],
        ),
        o.origin === t ? o.source : null
      );
    }
    ((l.readShoppingOrigin = d),
      (l.readShoppingSource = m),
      (l.isShoppingSourceCurrent = f),
      (l.createShoppingCatalogueVmGuard = g),
      (l.subscribeToShoppingSource = h),
      (l.useShoppingSource = y));
  },
  98,
);
