__d(
  "WAWebFileDropDrawerFreeze",
  [
    "WAWebDrawerManagerGlobalContext",
    "WAWebDrawerOpeningOwnership",
    "WAWebFileDropDrawerInput",
    "WAWebFileDropShownChat",
    "WAWebGetMaybeActiveChat",
    "WAWebGetMaybeChatById",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
        "keydown",
        "keypress",
        "keyup",
        "beforeinput",
        "paste",
        "cut",
        "dragstart",
      ],
      s = [
        "pointerdown",
        "pointerup",
        "mousedown",
        "mouseup",
        "click",
        "dblclick",
        "auxclick",
        "contextmenu",
      ],
      u = new WeakMap(),
      c = new WeakSet(),
      d = new WeakSet(),
      m = new WeakSet(),
      p = new WeakSet(),
      _ = null,
      f = null,
      g = !1;
    function h() {
      (o("WAWebFileDropShownChat").onShownChatChange(L), P(k()));
      var e = I();
      (T().forEach(function (t) {
        t !== e ? w(t) : v(t);
      }),
        y());
    }
    function y() {
      var e = T().length > 0;
      e !== g && ((g = e), e ? C() : b());
    }
    function C() {
      ([].concat(e, s).forEach(function (e) {
        return window.addEventListener(e, F, !0);
      }),
        window.addEventListener("touchstart", A, !0),
        window.addEventListener("dragenter", O, !0),
        window.addEventListener("dragover", O, !0),
        window.addEventListener("drop", O, !0));
    }
    function b() {
      ([].concat(e, s).forEach(function (e) {
        return window.removeEventListener(e, F, !0);
      }),
        window.removeEventListener("touchstart", A, !0),
        window.removeEventListener("dragenter", O, !0),
        window.removeEventListener("dragover", O, !0),
        window.removeEventListener("drop", O, !0));
    }
    function v(e) {
      o("WAWebDrawerOpeningOwnership").getDrawerOpeningOwner(e) == null &&
      W(e) &&
      o("WAWebFileDropShownChat").getShownChatChanges() > 0
        ? p.add(e)
        : M(e);
    }
    function S(e) {
      var t = k();
      t != null && (E(t, e), c.add(t), P(t), y());
    }
    function R() {
      var e;
      return (
        P(k()),
        ((e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
          "mid",
        )) == null
          ? void 0
          : e.getCurrentDrawerId()) != null || T().length > 0
      );
    }
    function L(e) {
      var t = e.departingChatId,
        n = e.isSwitch,
        a = e.nextChatId,
        i = I();
      (P(i),
        T().forEach(function (e) {
          var l, s, c;
          if ((m.delete(e), p.has(e))) {
            e === i && !n && m.add(e);
            return;
          }
          var _ = o("WAWebDrawerOpeningOwnership").getDrawerOpeningOwner(e);
          if (_ == null && !u.has(e)) {
            if (d.has(e)) return;
            E(e, t);
          }
          r("WAWebWid").equals(
            (l =
              (s = _ == null ? void 0 : _.chatId) != null
                ? s
                : (c = u.get(e)) == null
                  ? void 0
                  : c.chatId) != null
              ? l
              : null,
            a != null ? a : null,
          )
            ? d.delete(e)
            : e === i && !n
              ? m.add(e)
              : W(e) || w(e);
        }),
        y());
    }
    function E(e, t) {
      u.set(e, {
        chatId: t,
        changes: o("WAWebFileDropShownChat").getShownChatChanges(),
      });
    }
    function k() {
      var e;
      return (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
        "mid",
      )) == null || (e = e.uieRef.current) == null
        ? void 0
        : e.getElement();
    }
    function I() {
      var e,
        t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager("mid"),
        n = t == null ? void 0 : t.getCurrentDrawerId();
      if (n == null) return null;
      var r =
        t == null || (e = t.uieRef.current) == null ? void 0 : e.getElement();
      if ((r == null ? void 0 : r.isConnected) !== !0) return null;
      var a = o("WAWebDrawerOpeningOwnership").getDrawerOpeningOwner(r);
      return a == null || a.drawerId === n ? r : null;
    }
    function T() {
      var e = $();
      if (e == null) {
        var t = k();
        return (t == null ? void 0 : t.isConnected) === !0 ? [t] : [];
      }
      return e === D()
        ? x(e)
        : Array.from(e.children).flatMap(function (e) {
            return x(e);
          });
    }
    function D() {
      var e;
      return (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
        "mid",
      )) == null || (e = e.transitionHostRef) == null
        ? void 0
        : e.current;
    }
    function x(e) {
      return Array.from(e.children).filter(function (e) {
        return e instanceof HTMLElement;
      });
    }
    function $() {
      var e,
        t,
        n = (e = _) == null ? void 0 : e.deref();
      return (n == null ? void 0 : n.isConnected) === !0
        ? n
        : ((t = f) == null || t.disconnect(), (f = null), (_ = null), null);
    }
    function P(e) {
      var t,
        n,
        r = D(),
        o =
          r != null
            ? r
            : e == null || (t = e.parentElement) == null
              ? void 0
              : t.parentElement;
      if (!(o == null || o === $())) {
        ((n = f) == null || n.disconnect(), (_ = new WeakRef(o)));
        var a = new MutationObserver(N);
        ((f = a),
          a.observe(o, { childList: !0 }),
          r == null &&
            Array.from(o.children).forEach(function (e) {
              return a.observe(e, { childList: !0 });
            }));
      }
    }
    function N(e) {
      var t = $(),
        n = D();
      (e.forEach(function (e) {
        e.addedNodes.forEach(function (r) {
          if (r instanceof HTMLElement)
            if (n == null && e.target === t) {
              var o;
              ((o = f) == null || o.observe(r, { childList: !0 }),
                Array.from(r.children).forEach(M));
            } else M(r);
        });
      }),
        y());
    }
    function M(e) {
      var t, n, a;
      if (e instanceof HTMLElement) {
        var i = o("WAWebDrawerOpeningOwnership").getDrawerOpeningOwner(e);
        if (i != null) {
          q(i.chatId, o("WAWebFileDropShownChat").getShownChatId()) &&
            !W(e) &&
            w(e);
          return;
        }
        if (!u.has(e)) {
          var l;
          if (d.has(e)) return;
          E(
            e,
            (l = o("WAWebGetMaybeActiveChat").getMaybeActiveChat()) == null
              ? void 0
              : l.id,
          );
        }
        r("WAWebWid").equals(
          (t = (n = u.get(e)) == null ? void 0 : n.chatId) != null ? t : null,
          (a = o("WAWebFileDropShownChat").getShownChatId()) != null ? a : null,
        ) || w(e);
      }
    }
    function w(e) {
      d.add(e);
      var t = document.activeElement;
      t instanceof HTMLElement && e.contains(t) && t.blur();
    }
    function A(e) {
      o("WAWebFileDropDrawerInput").isAimedAtFrozenDrawer(e, {
        frozenDrawers: d,
        getMidDrawers: T,
        isOwnedByAnotherChat: B,
      }) && e.stopPropagation();
    }
    function F(e) {
      o("WAWebFileDropDrawerInput").isAimedAtFrozenDrawer(e, {
        frozenDrawers: d,
        getMidDrawers: T,
        isOwnedByAnotherChat: B,
      }) && (e.stopPropagation(), e.preventDefault());
    }
    function O(e) {
      o("WAWebFileDropDrawerInput").isAimedAtFrozenDrawer(e, {
        frozenDrawers: d,
        getMidDrawers: T,
        isOwnedByAnotherChat: B,
      }) &&
        (e.stopPropagation(),
        e.preventDefault(),
        e.dataTransfer != null && (e.dataTransfer.dropEffect = "none"));
    }
    function B(e) {
      var t,
        n,
        r = o("WAWebDrawerOpeningOwnership").getDrawerOpeningOwner(e),
        a = u.get(e);
      return (r == null && a == null && !p.has(e)) || m.has(e) || W(e)
        ? !1
        : r != null
          ? q(r.chatId, o("WAWebFileDropShownChat").getShownChatId())
          : a == null
            ? !0
            : o("WAWebFileDropShownChat").getShownChatChanges() > a.changes
              ? q(a.chatId, o("WAWebFileDropShownChat").getShownChatId())
              : a.chatId == null ||
                  ((t = o("WAWebGetMaybeChatById").getMaybeChatById(
                    a.chatId,
                  )) == null
                    ? void 0
                    : t.active) === !0
                ? !1
                : q(
                    a.chatId,
                    (n = o("WAWebGetMaybeActiveChat").getMaybeActiveChat()) ==
                      null
                      ? void 0
                      : n.id,
                  );
    }
    function W(e) {
      var t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
        "mid",
      );
      return (
        e === I() &&
        !c.has(e) &&
        (t == null ? void 0 : t.hasCloseGuard()) === !0
      );
    }
    function q(e, t) {
      return t != null && !r("WAWebWid").equals(e != null ? e : null, t);
    }
    ((l.startDrawerFreeze = h),
      (l.noteFileDropDrawer = S),
      (l.isAnyMidDrawerOnScreen = R));
  },
  98,
);
