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
      c = new WeakMap(),
      d = new WeakSet(),
      m = new WeakSet(),
      p = new WeakSet(),
      _ = null,
      f = null,
      g = !1;
    function h() {
      (o("WAWebFileDropShownChat").onShownChatChange(L), N(I()));
      var e = T();
      (D().forEach(function (t) {
        t !== e ? A(t) : v(t);
      }),
        y());
    }
    function y() {
      var e = D().length > 0;
      e !== g && ((g = e), e ? C() : b());
    }
    function C() {
      ([].concat(e, s).forEach(function (e) {
        return window.addEventListener(e, O, !0);
      }),
        window.addEventListener("touchstart", F, !0),
        window.addEventListener("dragenter", B, !0),
        window.addEventListener("dragover", B, !0),
        window.addEventListener("drop", B, !0));
    }
    function b() {
      ([].concat(e, s).forEach(function (e) {
        return window.removeEventListener(e, O, !0);
      }),
        window.removeEventListener("touchstart", F, !0),
        window.removeEventListener("dragenter", B, !0),
        window.removeEventListener("dragover", B, !0),
        window.removeEventListener("drop", B, !0));
    }
    function v(e) {
      o("WAWebDrawerOpeningOwnership").getDrawerOpeningOwner(e) == null &&
      q(e) &&
      o("WAWebFileDropShownChat").getShownChatChanges() > 0
        ? p.add(e)
        : w(e);
    }
    function S(e, t) {
      var n = I();
      n != null && (k(n, e), c.set(n, t), N(n), y());
    }
    function R() {
      var e;
      return (
        N(I()),
        ((e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
          "mid",
        )) == null
          ? void 0
          : e.getCurrentDrawerId()) != null || D().length > 0
      );
    }
    function L(e) {
      var t = e.departingChatId,
        n = e.isSwitch,
        a = e.nextChatId,
        i = T();
      (N(i),
        D().forEach(function (e) {
          var l, s, c;
          if ((m.delete(e), p.has(e))) {
            e === i && !n && m.add(e);
            return;
          }
          var _ = o("WAWebDrawerOpeningOwnership").getDrawerOpeningOwner(e);
          if (_ == null && !u.has(e)) {
            if (d.has(e)) return;
            k(e, t);
          }
          E(e) &&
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
              : q(e) || A(e);
        }),
        y());
    }
    function E(e) {
      if (!c.has(e)) return !0;
      var t = c.get(e),
        n = o("WAWebFileDropShownChat").getShownThreadId();
      return t == null ? n == null : t.equals(n);
    }
    function k(e, t) {
      u.set(e, {
        chatId: t,
        changes: o("WAWebFileDropShownChat").getShownChatChanges(),
      });
    }
    function I() {
      var e;
      return (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
        "mid",
      )) == null || (e = e.uieRef.current) == null
        ? void 0
        : e.getElement();
    }
    function T() {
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
    function D() {
      var e = P();
      if (e == null) {
        var t = I();
        return (t == null ? void 0 : t.isConnected) === !0 ? [t] : [];
      }
      return e === x()
        ? $(e)
        : Array.from(e.children).flatMap(function (e) {
            return $(e);
          });
    }
    function x() {
      var e;
      return (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
        "mid",
      )) == null || (e = e.transitionHostRef) == null
        ? void 0
        : e.current;
    }
    function $(e) {
      return Array.from(e.children).filter(function (e) {
        return e instanceof HTMLElement;
      });
    }
    function P() {
      var e,
        t,
        n = (e = _) == null ? void 0 : e.deref();
      return (n == null ? void 0 : n.isConnected) === !0
        ? n
        : ((t = f) == null || t.disconnect(), (f = null), (_ = null), null);
    }
    function N(e) {
      var t,
        n,
        r = x(),
        o =
          r != null
            ? r
            : e == null || (t = e.parentElement) == null
              ? void 0
              : t.parentElement;
      if (!(o == null || o === P())) {
        ((n = f) == null || n.disconnect(), (_ = new WeakRef(o)));
        var a = new MutationObserver(M);
        ((f = a),
          a.observe(o, { childList: !0 }),
          r == null &&
            Array.from(o.children).forEach(function (e) {
              return a.observe(e, { childList: !0 });
            }));
      }
    }
    function M(e) {
      var t = P(),
        n = x();
      (e.forEach(function (e) {
        e.addedNodes.forEach(function (r) {
          if (r instanceof HTMLElement)
            if (n == null && e.target === t) {
              var o;
              ((o = f) == null || o.observe(r, { childList: !0 }),
                Array.from(r.children).forEach(w));
            } else w(r);
        });
      }),
        y());
    }
    function w(e) {
      var t, n, a;
      if (e instanceof HTMLElement) {
        var i = o("WAWebDrawerOpeningOwnership").getDrawerOpeningOwner(e);
        if (i != null) {
          U(i.chatId, o("WAWebFileDropShownChat").getShownChatId()) &&
            !q(e) &&
            A(e);
          return;
        }
        if (!u.has(e)) {
          var l;
          if (d.has(e)) return;
          k(
            e,
            (l = o("WAWebGetMaybeActiveChat").getMaybeActiveChat()) == null
              ? void 0
              : l.id,
          );
        }
        r("WAWebWid").equals(
          (t = (n = u.get(e)) == null ? void 0 : n.chatId) != null ? t : null,
          (a = o("WAWebFileDropShownChat").getShownChatId()) != null ? a : null,
        ) || A(e);
      }
    }
    function A(e) {
      d.add(e);
      var t = document.activeElement;
      t instanceof HTMLElement && e.contains(t) && t.blur();
    }
    function F(e) {
      o("WAWebFileDropDrawerInput").isAimedAtFrozenDrawer(e, {
        frozenDrawers: d,
        getMidDrawers: D,
        isOwnedByAnotherChat: W,
      }) && e.stopPropagation();
    }
    function O(e) {
      o("WAWebFileDropDrawerInput").isAimedAtFrozenDrawer(e, {
        frozenDrawers: d,
        getMidDrawers: D,
        isOwnedByAnotherChat: W,
      }) && (e.stopPropagation(), e.preventDefault());
    }
    function B(e) {
      o("WAWebFileDropDrawerInput").isAimedAtFrozenDrawer(e, {
        frozenDrawers: d,
        getMidDrawers: D,
        isOwnedByAnotherChat: W,
      }) &&
        (e.stopPropagation(),
        e.preventDefault(),
        e.dataTransfer != null && (e.dataTransfer.dropEffect = "none"));
    }
    function W(e) {
      var t,
        n,
        r = o("WAWebDrawerOpeningOwnership").getDrawerOpeningOwner(e),
        a = u.get(e);
      return (r == null && a == null && !p.has(e)) || m.has(e) || q(e)
        ? !1
        : r != null
          ? U(r.chatId, o("WAWebFileDropShownChat").getShownChatId())
          : a == null
            ? !0
            : o("WAWebFileDropShownChat").getShownChatChanges() > a.changes
              ? U(a.chatId, o("WAWebFileDropShownChat").getShownChatId())
              : a.chatId == null ||
                  ((t = o("WAWebGetMaybeChatById").getMaybeChatById(
                    a.chatId,
                  )) == null
                    ? void 0
                    : t.active) === !0
                ? !1
                : U(
                    a.chatId,
                    (n = o("WAWebGetMaybeActiveChat").getMaybeActiveChat()) ==
                      null
                      ? void 0
                      : n.id,
                  );
    }
    function q(e) {
      var t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
        "mid",
      );
      return (
        e === T() &&
        !c.has(e) &&
        (t == null ? void 0 : t.hasCloseGuard()) === !0
      );
    }
    function U(e, t) {
      return t != null && !r("WAWebWid").equals(e != null ? e : null, t);
    }
    ((l.startDrawerFreeze = h),
      (l.noteFileDropDrawer = S),
      (l.isAnyMidDrawerOnScreen = R));
  },
  98,
);
