__d(
  "Tooltip",
  [
    "fbt",
    "invariant",
    "Arbiter",
    "AsyncRequest",
    "CSS",
    "ContextualLayer",
    "ContextualLayerAutoFlip",
    "DOM",
    "Event",
    "Style",
    "TooltipData",
    "Vector",
    "emptyFunction",
    "getElementText",
    "getInlineBoundingRect",
    "getOrCreateDOMID",
    "gkx",
    "nl2br",
    "setImmediate",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    var e,
      c = null,
      d = null,
      m = null,
      p = null,
      _ = null,
      f = null,
      g = null,
      h = !1,
      y = [],
      C = [];
    function b() {
      if (!_) {
        ((f = r("DOM").create("div", {
          className: "tooltipContent",
          "data-testid": "tooltip_testid",
        })),
          (g = r("getOrCreateDOMID")(f)));
        var e = r("DOM").create("i", { className: "arrow" }),
          t = r("DOM").create("div", { className: "uiTooltipX" }, [f, e]);
        ((_ = new (r("ContextualLayer"))({}, t)),
          _.shouldSetARIAProperties(!1),
          _.enableBehavior(r("ContextualLayerAutoFlip")),
          r("gkx")("25574") && (_.getRoot().style.pointerEvents = "none"));
      }
    }
    function v(e, t) {
      (R._show(e, s._(/*BTDS*/ "")),
        new (r("AsyncRequest"))(t)
          .setHandler(function (t) {
            (R._show(e, t.getPayload()), _ && _.updatePosition());
          })
          .setErrorHandler(r("emptyFunction"))
          .send());
    }
    var S;
    r("Event").listen(document.documentElement, "mouseover", function (e) {
      ((S = e),
        r("setImmediate")(function () {
          S = null;
        }));
    });
    var R = {
      remove: (e = o("TooltipData")).remove,
      set: e.set,
      refreshIfActive: e.refreshIfActive,
      _store: e._store,
      propsFor: e.propsFor,
      enableDisplayOnOverflow: e.enableDisplayOnOverflow,
      enablePersistOnClick: e.enablePersistOnClick,
      suppress: e.suppress,
      _get: e._get,
      isActive: function (t) {
        return t === c;
      },
      process: function (t, n) {
        if (r("DOM").contains(t, n) && t !== c) {
          R.fetchIfNecessary(t);
          var e = R._get(t);
          if (e.suppress) return;
          e.delay ? R._showWithDelay(t, e.delay) : R.show(t);
        }
      },
      fetchIfNecessary: function (t) {
        var e = t.getAttribute("data-tooltip-uri");
        e && (t.removeAttribute("data-tooltip-uri"), v(t, e));
      },
      suspend: function () {
        h = !0;
      },
      hide: function () {
        var e = c,
          t,
          n = h;
        h = !1;
        try {
          (r("Arbiter").inform("tooltip/requesthide", { context: e }), (t = h));
        } finally {
          h = n;
        }
        t || (e && R.commitHide(e));
      },
      commitHide: function (t) {
        if (!d || t !== d) {
          if (t && _)
            for (_.hide(), c = null; y.length; ) {
              var e;
              (e = y.pop()) == null || e.remove();
            }
          r("Arbiter").inform("tooltip/hide", { context: t });
        }
      },
      _show: function (t, n) {
        (R._store({ context: t, content: n }), R.isActive(t) && R.show(t));
      },
      show: function (t) {
        var e,
          n = h;
        h = !1;
        try {
          (r("Arbiter").inform("tooltip/requestshow", { context: t }), (e = h));
        } finally {
          h = n;
        }
        e || R.commitShow(t);
      },
      commitShow: function (t) {
        var e = function () {
            t.removeAttribute("aria-describedby");
            var e = R._get(t);
            (e.className && _ && o("CSS").removeClass(_.getRoot(), e.className),
              R.hide());
          },
          n = function (n) {
            r("DOM").contains(c, n.getTarget()) || e();
          };
        ((d = t),
          b(),
          t !== c && R.commitHide(c),
          (d = null),
          t !== c && r("Arbiter").inform("tooltip/beforeshow", { context: t }));
        var a = R._get(t);
        if (!(a.suppress || R.allSuppressed)) {
          var i = a.content;
          if (a.overflowDisplay) {
            if (t.offsetWidth >= t.scrollWidth) return;
            i || (i = r("getElementText")(t));
          }
          var l = i
              ? function () {
                  (t.setAttribute("aria-describedby", g), _ && _.show());
                }
              : function () {},
            s = 0,
            m = a.offsetY ? parseInt(a.offsetY, 10) : 0;
          if (a.position === "left" || a.position === "right")
            m = (t.offsetHeight - 28) / 2;
          else if (a.alignH !== "center") {
            var p = t.offsetWidth;
            p < 32 && (s = ((p - 32) / 2) * (a.alignH === "right" ? -1 : 1));
          }
          var h = S
            ? r("Vector").getEventPosition(S)
            : r("Vector").getElementPosition(t);
          if (
            (_ || u(0, 4328),
            _.setContextWithBounds(t, r("getInlineBoundingRect")(t, h))
              .setOffsetX(s)
              .setOffsetY(m)
              .setPosition(a.position)
              .setAlignment(a.alignH),
            typeof i == "string")
          ) {
            o("CSS").addClass(_.getRoot(), "invisible_elem");
            var C = r("DOM").create("span", {}, r("nl2br")(i)),
              v = r("DOM").create("div", { className: "tooltipText" }, C);
            (r("DOM").setContent(f, v),
              l(),
              o("CSS").removeClass(_.getRoot(), "invisible_elem"));
          } else (r("DOM").setContent(f, i), l());
          y.push(
            r("Event").listen(document.documentElement, "mouseover", n),
            r("Event").listen(document.documentElement, "focusin", n),
          );
          var L = r("Style").getScrollParent(t);
          (L !== window && y.push(r("Event").listen(L, "scroll", e)),
            a.persistOnClick || y.push(r("Event").listen(t, "click", e)),
            a.className && o("CSS").addClass(_.getRoot(), a.className),
            (c = t));
        }
      },
      _showWithDelay: function (t, n) {
        if ((t !== m && R._clearDelay(), !p)) {
          var e = function (t) {
            r("DOM").contains(m, t.getTarget()) || R._clearDelay();
          };
          (C.push(
            r("Event").listen(document.documentElement, "mouseover", e),
            r("Event").listen(document.documentElement, "focusin", e),
          ),
            (m = t),
            (p = window.setTimeout(function () {
              (R._clearDelay(), R.show(t));
            }, n)));
        }
      },
      _clearDelay: function () {
        for (window.clearTimeout(p), m = null, p = null; C.length; ) {
          var e;
          (e = C.pop()) == null || e.remove();
        }
      },
    };
    r("Event").listen(window, "scroll", R.hide);
    var L = R;
    l.default = L;
  },
  226,
);
