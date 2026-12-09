__d(
  "cometVirtualizationPinExclusion",
  ["FocusManager", "WeakRefApiUtils", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).useCallback,
      u = o("WeakRefApiUtils").getNativeWeakSetOrFallback(),
      c = o("WeakRefApiUtils").getNativeWeakMapOrFallback(),
      d = new u(),
      m = new u(),
      p = new u(),
      _ = new c(),
      f = new Set([
        "button",
        "checkbox",
        "combobox",
        "link",
        "menuitem",
        "menuitemcheckbox",
        "menuitemradio",
        "option",
        "radio",
        "scrollbar",
        "searchbox",
        "slider",
        "spinbutton",
        "switch",
        "tab",
        "textbox",
        "treeitem",
      ]);
    function g() {
      return s(function (e) {
        if (e != null)
          return (
            m.add(e),
            function () {
              m.delete(e);
            }
          );
      }, []);
    }
    function h(e) {
      for (var t = e instanceof Element ? e : null; t != null; ) {
        if (m.has(t)) return !0;
        t = t.parentElement;
      }
      return !1;
    }
    function y() {
      return s(function (e) {
        e != null && d.add(e);
      }, []);
    }
    function C() {
      return s(function (e) {
        e != null && p.add(e);
      }, []);
    }
    function b(e) {
      return s(
        function (t) {
          t != null && _.set(t, e);
        },
        [e],
      );
    }
    function v(e) {
      if (e.localName !== "a") return !1;
      var t = e.getAttribute("href");
      return t != null && t !== "" && !t.startsWith("#");
    }
    function S(e) {
      for (
        var t = e instanceof Element ? e : null, n = !1, r = null;
        t != null;
      ) {
        var o;
        if (((r = r != null ? r : _.get(t)), (n = n || v(t)), d.has(t)))
          return { excluded: !0, reason: r != null ? r : "other" };
        if (n && p.has(t))
          return { excluded: !0, reason: r != null ? r : "other" };
        t = (o = t.parentElement) != null ? o : null;
      }
      return { excluded: !1, reason: r != null ? r : "other" };
    }
    function R(e) {
      return S(e).excluded;
    }
    function L(e) {
      var t = e.getAttribute("role");
      return (t != null && f.has(t)) ||
        e.localName === "a" ||
        e.localName === "button" ||
        e.localName === "input" ||
        e.localName === "label" ||
        e.localName === "select" ||
        e.localName === "summary" ||
        e.localName === "textarea"
        ? !0
        : e instanceof HTMLElement && (e.isContentEditable || e.tabIndex >= 0);
    }
    function E(e, t, n) {
      if (
        e !== "click" ||
        !(t instanceof Element) ||
        !(n instanceof Element) ||
        !n.contains(t)
      )
        return !1;
      for (var r = t; r != null; ) {
        if (L(r)) return !1;
        if (r === n) return !0;
        r = r.parentElement;
      }
      return !1;
    }
    function k(e) {
      return S(e).reason;
    }
    function I(e, t, n) {
      return (
        e === "focus" &&
        t instanceof Node &&
        n instanceof Node &&
        !n.contains(t)
      );
    }
    function T(e) {
      return e === "focus" && o("FocusManager").isFocusingWithoutUserIntent();
    }
    function D(e, t, n) {
      var r = window.setTimeout(function () {
        var r,
          o = S(e);
        ((r = n == null ? void 0 : n(e)) != null ? r : o.excluded) ||
          t(o.reason);
      }, 0);
      return function () {
        return window.clearTimeout(r);
      };
    }
    ((l.useRegisteredPinExclusionRef = g),
      (l.isRegisteredInteractionExcludedFromPin = h),
      (l.usePinExclusionRef = y),
      (l.useLinkPinExclusionRef = C),
      (l.useInteractionPinReasonRef = b),
      (l.getInteractionPinDecision = S),
      (l.isInteractionExcludedFromPin = R),
      (l.isNonInteractiveClickExcludedFromPin = E),
      (l.getInteractionPinReason = k),
      (l.isPortalFocusExcludedFromPin = I),
      (l.isProgrammaticFocusExcludedFromPin = T),
      (l.schedulePinAfterPendingHydration = D));
  },
  98,
);
