__d(
  "hyperionAutoLogging",
  [
    "Promise",
    "hyperionChannel",
    "hyperionCore",
    "hyperionDOM",
    "hyperionFlowlet",
    "hyperionFlowletCore",
    "hyperionGlobals",
    "hyperionHook",
    "hyperionReact",
    "hyperionTestAndSet",
    "hyperionTimedTrigger",
    "hyperionUtil",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h = new (c || (c = o("hyperionHook"))).Hook(),
      y,
      C = function () {
        return Date.now();
      };
    function b(e) {
      C = e;
    }
    var v = -1,
      S = 0,
      R = typeof performance == "object",
      L = R && typeof performance.now == "function";
    R &&
      (performance.timeOrigin
        ? (v = performance.timeOrigin)
        : performance.timing &&
          performance.timing.navigationStart &&
          (v = performance.timing.navigationStart));
    var E,
      k,
      I = function () {
        return 0;
      };
    if (L && v !== -1) {
      if (
        ((E = function () {
          return performance.now() + v;
        }),
        (k = function () {
          return E() + S;
        }),
        (I = function () {
          var e = Date.now() - E();
          return (e > 500 && ((S = e), h.call(e)), e);
        }),
        typeof window == "object" &&
          typeof window.addEventListener == "function")
      ) {
        var T = { capture: !1, passive: !0 };
        (window.addEventListener("blur", I, T),
          window.addEventListener("focus", I, T));
      }
    } else
      k = E = function () {
        return C();
      };
    var D = {
      setFallback: b,
      fromRelativeTime: (function () {
        if (
          (o("hyperionGlobals").assert(
            v !== -1,
            "cannot convert from relative time without a time origin value for navigation start",
          ),
          v === -1)
        ) {
          var e = L ? Date.now() - performance.now() : 0;
          return function (t) {
            return t + e;
          };
        } else
          return function (e) {
            return e + v;
          };
      })(),
      __adjust: I,
    };
    y = Object.assign(k, D);
    var x = null;
    function $() {
      return (
        x == null &&
          (x = new (d || (d = o("hyperionUtil"))).SessionPersistentData(
            "alcei",
            function () {
              return -1;
            },
            function (e) {
              return "" + e;
            },
            function (e) {
              return parseInt(e) || -1;
            },
          )),
        x
      );
    }
    function P() {
      var e = $();
      return e.setValue(e.getValue() + 1);
    }
    function N() {
      return $().getValue();
    }
    var M = Object.freeze({
      __proto__: null,
      getLastUsedEventIndex: N,
      getNextEventIndex: P,
    });
    function w(e) {
      return { id: e.id, name: e.getFullName() };
    }
    var A = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.toJSON = function () {
            return babelHelpers.extends({}, w(this), {
              data: {
                surface: this.data.surface,
                triggerFlowlet:
                  this.data.triggerFlowlet && w(this.data.triggerFlowlet),
              },
            });
          }),
          t
        );
      })((m || (m = o("hyperionFlowletCore"))).Flowlet),
      F = (function (e) {
        function t() {
          return e.call(this, A) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(m.FlowletManager),
      O = new F();
    function B(e, t, n) {
      var r,
        o = O.top(),
        a = babelHelpers.extends(
          {
            event: "custom",
            eventTimestamp: y(),
            eventIndex:
              (r = n == null ? void 0 : n.eventIndex) != null ? r : P(),
            callFlowlet: o,
            triggerFlowlet: o == null ? void 0 : o.data.triggerFlowlet,
            metadata: t,
          },
          n,
        );
      return (e.emit("al_custom_event", a), a);
    }
    var W = Object.freeze({ __proto__: null, emitALCustomEvent: B }),
      q = function (t) {
        return !0;
      },
      U = q;
    function V(e) {
      U = e;
    }
    var H = null,
      G = "__reactFiber$",
      z = function (t) {
        var e = null,
          n = null,
          r = !1,
          o = t;
        if ((H != null && (e = o[G + H]), e != null)) return e;
        for (var a of Object.keys(t))
          if (a.startsWith(G)) {
            ((n = a), (H = a.replace(G, "")));
            break;
          } else a.startsWith("_reactListening") && (r = !0);
        return n == null
          ? r && t.parentElement != null
            ? z(t.parentElement)
            : null
          : o[n];
      },
      j = function (t) {
        var e,
          n,
          r = (e = t.displayName) != null ? e : t.name;
        if (r == null) return null;
        var o = r.match(/.*\[from (.*)\.react\]/);
        return (n = o == null ? void 0 : o[1]) != null ? n : r;
      };
    function K(e, t) {
      if (e == null) return null;
      var n = e;
      try {
        for (var r = null, o = [], a = z(n), i = 0, l = !1; a; ) {
          if (t != null && t(r != null, i++)) {
            (o.push("..."), (l = !0));
            break;
          }
          var s = a.type;
          if (s == null || typeof s == "string") {
            a = a.return;
            continue;
          }
          var u = j(s);
          (u == null && s.render != null && (u = j(s.render)),
            u != null && u !== "" && (o.push(u), r == null && U(u) && (r = u)),
            (a = a.return));
        }
        return o.length > 0 ? { name: r, stack: o, isTruncated: l } : null;
      } catch (e) {
        return null;
      }
    }
    var Q = "__alInfo",
      X = "data-auto-logging-component-type",
      Y = (function () {
        function e(e) {
          ((this.reactComponentData = null),
            (this.reactComponentType = null),
            (this.element = e),
            (p || (p = o("hyperionCore"))).intercept(
              e,
              (_ || (_ = o("hyperionDOM"))).IElementtPrototype,
            ),
            p.setVirtualPropertyValue(e, Q, this),
            this.cacheInfo());
        }
        var t = e.prototype;
        return (
          (t.cacheInfo = function () {
            (this.getReactComponentData(), this.getReactComponentType());
          }),
          (e.get = function (t) {
            return (p || (p = o("hyperionCore"))).getVirtualPropertyValue(t, Q);
          }),
          (e.getOrCreate = function (n) {
            var t;
            return (t = e.get(n)) != null ? t : new e(n);
          }),
          (e.getReactComponentData = function (n, r) {
            var t, o;
            return (t =
              (o = e.get(n)) == null ? void 0 : o.getReactComponentData()) !=
              null
              ? t
              : K(n, r);
          }),
          (t.getReactComponentData = function () {
            return (
              this.reactComponentData ||
                (this.reactComponentData = K(this.element)),
              this.reactComponentData
            );
          }),
          (t.getReactComponentName = function () {
            var e;
            return (e = this.getReactComponentData()) == null ? void 0 : e.name;
          }),
          (t.getReactComponentType = function () {
            return (
              this.reactComponentType ||
                (this.reactComponentType = this.element.getAttribute(X)),
              this.reactComponentType
            );
          }),
          e
        );
      })();
    function J(e, t) {
      var n;
      return (n = e.__ext) == null ? void 0 : n[t];
    }
    function Z(e, t, n) {
      var r, o, a;
      (r = e.__ext) != null || (e.__ext = {});
      var i = (a = (o = e.__ext)[t]) != null ? a : (o[t] = {});
      Object.assign(i, n);
    }
    var ee = Object.freeze({
        __proto__: null,
        getEventExtension: J,
        setEventExtension: Z,
      }),
      te = "data-surface",
      ne = "data-non-int-surface",
      re = "/",
      oe = "data-surface-wrapper";
    function ae(e) {
      var t, n;
      return (t = (n = ie(e)) == null ? void 0 : n.getAttribute(te)) != null
        ? t
        : null;
    }
    function ie(e) {
      var t;
      return (t = e == null ? void 0 : e.closest("[" + te + "]")) != null
        ? t
        : null;
    }
    function le(e) {
      var t;
      return (t = e == null ? void 0 : e.getAttribute(te)) != null ? t : null;
    }
    function se() {
      return document.querySelectorAll("[" + te + "]");
    }
    function ue(e) {
      return e.getAttribute(oe) === "1";
    }
    function ce(e) {
      return Array.from(
        document.querySelectorAll(
          "[" + te + '="' + e + '"],[' + ne + '="' + e + '"]',
        ),
      );
    }
    var de = Object.freeze({
        __proto__: null,
        getAncestralSurfaceNode: ie,
        getElementSurface: le,
        getElementsWithSurfaces: se,
        getSurfaceElement: ce,
        getSurfacePath: ae,
        isSurfaceWrapper: ue,
      }),
      me = function (t) {
        var e = globalThis.scheduler;
        if (typeof (e == null ? void 0 : e.postTask) == "function") {
          var n = e.postTask.bind(e);
          me = function (t) {
            n(t, { priority: "user-blocking" }).catch(function () {});
          };
        } else if (typeof MessageChannel == "function") {
          var r = [],
            o = new MessageChannel();
          ((o.port1.onmessage = function () {
            var e = r.shift();
            e == null || e();
          }),
            (me = function (t) {
              (r.push(t), o.port2.postMessage(null));
            }));
        } else
          me = function (t) {
            setTimeout(t, 0);
          };
        me(t);
      };
    function pe(e) {
      requestAnimationFrame(function () {
        me(e);
      });
    }
    var _e = {
        click: "onClick",
        contextmenu: "onContextMenu",
        dblclick: "onDoubleClick",
        drag: "onDrag",
        dragend: "onDragEnd",
        dragenter: "onDragEnter",
        dragexit: "onDragExit",
        dragleave: "onDragLeave",
        dragover: "onDragOver",
        dragstart: "onDragStart",
        drop: "onDrop",
        keydown: "onKeyDown",
        keypress: "onKeyPress",
        keyup: "onKeyUp",
        mousedown: "onMouseDown",
        mouseenter: "onMouseEnter",
        mouseleave: "onMouseLeave",
        mousemove: "onMouseMove",
        mouseout: "onMouseOut",
        mouseover: "onMouseOver",
        mouseup: "onMouseUp",
        submit: "onSubmit",
      },
      fe = { capture: !0, passive: !0 },
      ge = { capture: !1, passive: !0 },
      he = "data-interactable",
      ye = "interactableAncestor",
      Ce = function (t, n, r) {
        var e;
        function a(e, t, n, r) {
          var i, l, s, u;
          u = (p || (p = o("hyperionCore"))).getVirtualPropertyValue(e, ye);
          var c = (i = u) == null || (i = i[t]) == null ? void 0 : i[n ? 0 : 1];
          if (c !== void 0) return c;
          r != null ||
            (r =
              "[" +
              he +
              '*="' +
              t +
              '"]' +
              (n
                ? ""
                : ",input,button,select,option,details,dialog,summary,a[href]"));
          var d = e;
          ((d.matches(r) || ve(d, t)) && !Se(d)
            ? (c = d)
            : d.parentElement
              ? (c = a(d.parentElement, t, n, r))
              : (c = null),
            u != null || (u = {}));
          var m = (s = (l = u)[t]) != null ? s : (l[t] = []);
          return ((m[n ? 0 : 1] = c), p.setVirtualPropertyValue(e, ye, u), c);
        }
        function i(e, t, n) {
          for (
            var r =
                "[" +
                he +
                '*="' +
                t +
                '"]' +
                (n
                  ? ""
                  : ",input,button,select,option,details,dialog,summary,a[href]"),
              o = e;
            o != null;
            o = o.parentElement
          )
            if (o.matches(r) || ve(o, t)) {
              if (Se(o)) continue;
              return o;
            }
          return null;
        }
        var l =
          (e = o("hyperionGlobals").getFlags()) == null
            ? void 0
            : e.optimizeInteractibiltyCheck;
        return ((Ce = l ? a : i), Ce(t, n, r));
      };
    function be(e, t, n) {
      return (
        n === void 0 && (n = !1),
        e instanceof Element ? Ce(e, t, n) : null
      );
    }
    function ve(e, t) {
      var n = e["on" + t];
      return n != null;
    }
    var Se = function (t) {
        var e;
        function n(e) {
          return (
            e.tagName === "BODY" ||
            e.tagName === "HTML" ||
            e.tagName === "LABEL" ||
            (e.clientHeight === window.innerHeight &&
              e.clientWidth === window.innerWidth)
          );
        }
        var r = "ignoreInteractivity";
        function a(e) {
          var t;
          return (
            (t = (p || (p = o("hyperionCore"))).getVirtualPropertyValue(e, r)),
            t === !1 ||
              t === !0 ||
              ((t = n(e)),
              t &&
                (p || (p = o("hyperionCore"))).setVirtualPropertyValue(
                  e,
                  r,
                  t,
                )),
            t
          );
        }
        return (
          (Se =
            (e = o("hyperionGlobals").getFlags()) != null &&
            e.optimizeInteractibiltyCheck
              ? a
              : n),
          Se(t)
        );
      },
      Re = new Map(),
      Le = new Set();
    function Ee(e) {
      var t = Re.get(e);
      (t == null ? void 0 : t.active) === !0 &&
        (window.document.removeEventListener(e, t.captureHandler, fe),
        window.document.removeEventListener(e, t.bubbleHandler, ge),
        Le.delete(e),
        Re.set(e, babelHelpers.extends({}, t, { active: !1 })));
    }
    function ke(e, t) {
      var n,
        r = Re.get(e);
      (t != null && (Ee(e), (r = babelHelpers.extends({}, t, { active: !1 }))),
        ((n = r) == null ? void 0 : n.active) === !1 &&
          (Ie(),
          window.document.addEventListener(e, r.captureHandler, fe),
          window.document.addEventListener(e, r.bubbleHandler, ge),
          Le.add(e),
          Re.set(e, babelHelpers.extends({}, r, { active: !0 }))));
    }
    var Ie = function () {
      var e,
        t = function (t) {
          return "|" + t + "|";
        };
      function n(e, n) {
        var r = t(e);
        return n ? (n.includes(r) ? n : n + r) : r;
      }
      function r(e, n) {
        var r = t(e);
        return n == null ? void 0 : n.replace(r, "");
      }
      function a(e, t) {
        Se(e) || e.setAttribute(he, n(t, e.getAttribute(he)));
      }
      var i = new WeakMap();
      function l(e, t) {
        var n = i.get(e);
        if (!(n != null && n.has(t))) {
          var r = n != null ? n : new Set();
          (n == null && i.set(e, r),
            r.add(t),
            pe(function () {
              r.delete(t) && a(e, t);
            }));
        }
      }
      var s =
        (e = o("hyperionGlobals").getFlags()) != null &&
        e.deferInteractabilityCheck
          ? l
          : a;
      ((_ || (_ = o("hyperionDOM"))).addEventListener.onBeforeCallObserverAdd(
        function (e, t) {
          Le.has(e) && this instanceof Element && s(this, e);
        },
      ),
        _.removeEventListener.onBeforeCallObserverAdd(function (e, t) {
          if (this instanceof Element) {
            var n;
            (n = i.get(this)) == null || n.delete(e);
            var o = r(e, this.getAttribute(he));
            o ? this.setAttribute(he, o) : this.removeAttribute(he);
          }
        }),
        (g || (g = o("hyperionReact"))).onReactDOMElement.add(function (e, t) {
          if (t != null) {
            var r = t[he];
            (Le.forEach(function (e) {
              t[_e[e]] != null && (r = n(e, r));
            }),
              r && (t[he] = r));
          }
        }),
        (Ie = function () {}));
    };
    function Te(e) {
      return Le.has(e);
    }
    function De(e) {
      var t = e.replace(/[\u200B-\u200D\uFEFF]/g, "");
      if (t) {
        var n = t.split(/\r\n|\r|\n/),
          r = n && n.length > 0 ? n[0] : null;
        if (r != null) return r;
      }
      return "";
    }
    var xe = null,
      $e = 20,
      Pe = null;
    function Ne(e) {
      var t;
      ((xe = e),
        ($e = (t = xe.maxDepth) != null ? t : $e),
        e.enableElementTextCache && (Pe = new WeakMap()));
    }
    function Me(e, t, n, r) {
      var o, a, i;
      return (
        (o =
          (a = r == null ? void 0 : r.updateText) != null
            ? a
            : (i = xe) == null
              ? void 0
              : i.updateText) == null || o(e, t),
        n.push(e),
        n
      );
    }
    function we(e, t, n, r, o) {
      var a = t.nodeValue;
      return a != null && a !== "" ? Me({ text: a, source: n }, e, r, o) : null;
    }
    function Ae(e) {
      return e instanceof Element;
    }
    function Fe(e, t, n, r) {
      var o,
        a =
          (o = e.element.getAttribute(t)) == null
            ? void 0
            : o
                .split(" ")
                .filter(function (e, t, n) {
                  return n.indexOf(e) === t;
                })
                .map(function (e) {
                  return document.getElementById(e);
                })
                .filter(function (e) {
                  return Ae(e);
                });
      if (!(a != null && a.length)) return null;
      for (var i = 0; i < a.length; i++)
        (i && n.push({ text: " ", source: t }),
          (e.element = a[i]),
          Be(e, t, n, r));
      return n;
    }
    function Oe(e, t, n, r) {
      var o = e.element.getAttribute(t);
      return o != null && o !== "" ? Me({ text: o, source: t }, e, n, r) : null;
    }
    function Be(e, t, n, r) {
      for (
        var o = e.element, a = e.surface, i = o.firstChild;
        i;
        i = i.nextSibling
      )
        i instanceof Element && i.nodeType === Node.ELEMENT_NODE
          ? Be({ element: i, surface: a }, t, n, r)
          : i instanceof Text &&
            i.nodeType === Node.TEXT_NODE &&
            we({ element: o, surface: a }, i, t, n, r);
      return null;
    }
    var We =
        typeof ((e = window.CSS) == null ? void 0 : e.escape) == "function"
          ? function (e) {
              return window.CSS.escape(e);
            }
          : function (e) {
              return e.replace(/[\'\"\[\]\(\)]/g, function (e) {
                return "\\" + e;
              });
            },
      qe = /BUTTON|INPUT|METER|OUTPUT|PROGRESS|SELECT|TEXTAREA/;
    function Ue(e, t, n, r) {
      var o = e.element,
        a = e.surface,
        i = o.labels;
      if (i && i.length) {
        for (var l = 0, s = i.length; l < s; ++l) {
          var u = i[l];
          Be({ element: u, surface: a }, t, n, r);
        }
        return n;
      }
      if (!qe.test(o.nodeName)) return null;
      if (o.parentElement instanceof HTMLLabelElement)
        return (Be({ element: o.parentElement, surface: a }, t, n, r), n);
      if (o.id)
        try {
          var c = We(o.id),
            d = document.querySelectorAll("label[for='" + c + "']");
          if (d.length > 0) {
            for (var m = 0, p = d.length; m < p; ++m) {
              var _ = d[m];
              Be({ element: _, surface: a }, t, n, r);
            }
            return n;
          }
        } catch (e) {}
      return null;
    }
    function Ve(e, t, n, r, o) {
      var a, i, l, s;
      if ((r === void 0 && (r = 0), !(r > $e))) {
        var u = { element: e, surface: t },
          c =
            (a =
              (i =
                (l =
                  (s = Ue(u, "label", n, o)) != null
                    ? s
                    : Fe(u, "aria-labelledby", n, o)) != null
                  ? l
                  : Oe(u, "aria-label", n, o)) != null
                ? i
                : Oe(u, "aria-description", n, o)) != null
              ? a
              : Fe(u, "aria-describedby", n, o);
        if (!c)
          for (var d = e.firstChild; d; d = d.nextSibling)
            (o != null &&
              o.skipChildSurface &&
              d instanceof Element &&
              le(d) != null) ||
              (d instanceof HTMLElement && d.nodeType === Node.ELEMENT_NODE
                ? Ve(d, t, n, r + 1, o)
                : d instanceof Text &&
                  d.nodeType === Node.TEXT_NODE &&
                  we({ element: e, surface: t }, d, "innerText", n, o));
      }
    }
    function He(e, t, n, r, o) {
      var a, i, l, s, u;
      if (!e || !(e instanceof HTMLElement))
        return { elementName: null, elementText: null };
      if (r) {
        var c,
          d = (c = Pe) == null ? void 0 : c.get(e);
        if (d && d.surface === t) return d.result;
      }
      var m = [];
      if ((Ve(e, t, m, 0, o), m.length === 0 && n)) {
        var p = be(e.parentElement, n, !0);
        p && Ve(p, t, m, 0, o);
      }
      var _ =
          (a =
            (i =
              (l = o == null ? void 0 : o.getText) != null
                ? l
                : (s = xe) == null
                  ? void 0
                  : s.getText) == null
              ? void 0
              : i(m)) != null
            ? a
            : m.reduce(
                function (e, t) {
                  var n = De(t.text),
                    r = babelHelpers.extends({}, e, t, { text: e.text + n });
                  return r;
                },
                { text: "", source: "innerText" },
              ),
        f = {
          elementName: (u = _ == null ? void 0 : _.text) != null ? u : null,
          elementText: _,
        };
      if (r) {
        var g;
        (g = Pe) == null || g.set(e, { surface: t, result: f });
      }
      return f;
    }
    var Ge = Object.freeze({
        __proto__: null,
        SafeBubbleEventListenerOptions: ge,
        SafeCaptureEventListenerOptions: fe,
        UIEventNames: Le,
        cssEscape: We,
        disableUIEventHandlers: Ee,
        enableUIEventHandlers: ke,
        extractCleanText: De,
        getElementTextEvent: He,
        getInteractable: be,
        init: Ne,
        isTrackedEvent: Te,
      }),
      ze;
    (function (e) {
      ((e.REGAIN_PAGE_VISIBILITY = "REGAIN_PAGE_VISIBILITY"),
        (e.PAGE_FOCUS_GAINED = "PAGE_FOCUS_GAINED"),
        (e.PAGE_FOCUS_LOST = "PAGE_FOCUS_LOST"),
        (e.SCHEDULED = "SCHEDULED"),
        (e.START = "START"),
        (e.STOP = "STOP"));
    })(ze || (ze = {}));
    var je = 30 * 1e3,
      Ke = 4 * je,
      Qe = "visibilitychange",
      Xe = 0,
      Ye = y(),
      Je = null,
      Ze = null,
      et;
    function tt() {
      var e, t;
      return (e = (t = Ze) == null ? void 0 : t.heartbeatInterval) != null
        ? e
        : je;
    }
    function nt() {
      return Je != null;
    }
    function rt(e) {
      if (!nt()) {
        Ze = e;
        var t = e.channel,
          r = t.addListener("al_ui_event", function (e) {
            var t = e.eventTimestamp;
            Ye = t;
          }),
          o = function (t) {
            var e = document.hidden;
            if (!e) {
              var n = y();
              if (n - Xe >= je)
                if (((Ye = n), at(ze.REGAIN_PAGE_VISIBILITY), nt())) {
                  var r;
                  (r = Je) == null || r.delay(tt());
                } else it();
            }
          };
        document.addEventListener(Qe, o);
        var a;
        window.addEventListener(
          "focus",
          (a = function () {
            return at(ze.PAGE_FOCUS_GAINED);
          }),
          ge,
        );
        var i;
        (window.addEventListener(
          "blur",
          (i = function () {
            return at(ze.PAGE_FOCUS_LOST);
          }),
          ge,
        ),
          (et = function () {
            (document.removeEventListener(Qe, o),
              window.removeEventListener("focus", a, ge),
              window.removeEventListener("blur", i, ge),
              t.removeListener("al_ui_event", r));
          }),
          at(ze.START),
          it(),
          window.addEventListener("beforeunload", function () {
            (u || (u = n("Promise"))).resolve().then(ot);
          }));
      }
    }
    function ot() {
      nt() &&
        (Je != null && (Je.cancel(), (Je = null)),
        et == null || et(),
        at(ze.STOP));
    }
    function at(e) {
      var t = y();
      if (t - Ye <= Ke) {
        var n;
        ((n = Ze) == null ||
          n.channel.emit("al_heartbeat_event", {
            event: "heartbeat",
            eventIndex: P(),
            eventTimestamp: t,
            heartbeatType: e,
            metadata: {},
          }),
          (Xe = t));
      }
    }
    function it() {
      Je = new (o("hyperionTimedTrigger").TimedTrigger)(function () {
        nt() && (at(ze.SCHEDULED), it());
      }, tt());
    }
    var lt = "data-auto-logging-id";
    function st(e) {
      return e ? e.getAttribute(lt) : null;
    }
    function ut(e) {
      var t = (d || (d = o("hyperionUtil"))).guid();
      return (e.setAttribute(lt, t), t);
    }
    function ct(e) {
      var t;
      return (t = st(e)) != null ? t : ut(e);
    }
    var dt;
    function mt(e) {
      var t,
        n,
        r = window.location.hostname;
      o("hyperionGlobals").assert(
        r.endsWith(e.domain),
        "invalid top level domain for this page",
      );
      var a = e.maxAge || 10;
      dt = new (d || (d = o("hyperionUtil"))).CookiePersistentData(
        (t = e.cookieName) != null ? t : "alsfid",
        function () {
          return { id: (d || (d = o("hyperionUtil"))).guid(), timestamp: y() };
        },
        function (e) {
          return JSON.stringify(e);
        },
        function (e) {
          return JSON.parse(e);
        },
        "; max-age=" +
          a +
          "; path=" +
          ((n = e.path) != null ? n : "/") +
          "; domain=" +
          e.domain,
      );
      var i = y(),
        l = (i - dt.getValue().timestamp) / 1e3;
      l > a &&
        dt.setValue({
          id: (d || (d = o("hyperionUtil"))).guid(),
          timestamp: i,
        });
      var s = new (o("hyperionTimedTrigger").TimedTrigger)(function () {
        dt.setValue({ id: dt.getValue().id, timestamp: y() });
      }, 500);
      function u() {
        s.restart();
      }
      (e.channel.addListener("al_ui_event_capture", u),
        e.channel.addListener("al_ui_event", u),
        e.channel.addListener("al_heartbeat_event", function (e) {
          e.heartbeatType === ze.STOP && u();
        }));
    }
    function pt() {
      var e;
      return (e = dt) == null ? void 0 : e.getValue();
    }
    var _t = (function () {
        function e(e, t) {
          var n, r;
          ((this.$1 = !1),
            (this.elements = new Set()),
            (this.childrenMap = new Map()),
            (this.surface = e),
            (this.parent = t),
            (this.__ext = Object.create(
              (n = (r = this.parent) == null ? void 0 : r.__ext) != null
                ? n
                : null,
            )));
        }
        var t = e.prototype;
        return (
          (t.getChild = function (t) {
            var e;
            return (e = this.childrenMap.get(t)) != null ? e : null;
          }),
          (t.getChildren = function () {
            return Array.from(this.childrenMap.values());
          }),
          (t.addChild = function (t) {
            this.childrenMap.set(t.surfaceName, t);
          }),
          (t.removeChild = function (t) {
            return this.childrenMap.delete(t.surfaceName);
          }),
          (t.addElement = function (t) {
            this.elements.add(t);
          }),
          (t.getElements = function (t) {
            return (t === void 0 && (t = !1), Array.from(this.elements));
          }),
          (t.removeElement = function (t) {
            this.elements.delete(t);
          }),
          (t.isRemovable = function () {
            var e = this.childrenMap.size === 0;
            return e && !this.$1;
          }),
          (t.remove = function () {
            return this.isRemovable();
          }),
          (t.getInheritedPropery = function (t) {
            return this.__ext[t];
          }),
          (t.setInheritedPropery = function (t, n) {
            return ((this.__ext[t] = n), (this.$1 = !0), n);
          }),
          e
        );
      })(),
      ft = (function (e) {
        function t() {
          var n;
          return (
            (n = e.call(this, null, null) || this),
            (n.surface = null),
            (n.parent = null),
            (n.nonInteractiveSurface = null),
            (n.callFlowlet = null),
            (n.capability = null),
            (n.domAttributeName = null),
            (n.domAttributeValue = null),
            o("hyperionGlobals").assert(
              !t.singlton,
              "There should be only one instance of root ALSurfaceData",
            ),
            n
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.isRemovable = function () {
            return !1;
          }),
          t
        );
      })(_t);
    ft.singlton = new ft();
    var gt = "__uiEventMetadata",
      ht = new Map(),
      yt = (function (e) {
        function t(t, n, r, o, a, i, l, s, u, c) {
          var d;
          return (
            (d = e.call(this, n, r) || this),
            (d.$ALSurfaceData$p_1 = null),
            (d.$ALSurfaceData$p_2 = null),
            (d.surfaceName = t),
            (d.surface = n),
            (d.parent = r),
            (d.nonInteractiveSurface = o),
            (d.callFlowlet = a),
            (d.capability = i),
            (d.metadata = l),
            (d.domAttributeName = u),
            (d.domAttributeValue = c),
            d.parent.addChild(d),
            (i != null && i.nonInteractive) || ht.set(n, d),
            d.setUIEventMetadata(s),
            d
          );
        }
        (babelHelpers.inheritsLoose(t, e),
          (t.tryGet = function (t) {
            return ht.get(t);
          }),
          (t.get = function (t) {
            var e = ht.get(t);
            return (
              o("hyperionGlobals").assert(
                e != null,
                "Invalid situation! Surface " + t + " does not exits!",
              ),
              e
            );
          }));
        var n = t.prototype;
        return (
          (n.getElements = function (n) {
            var t = e.prototype.getElements.call(this, n);
            if (t.length === 0 && n)
              for (
                var r = document.querySelectorAll(
                    "[" +
                      this.domAttributeName +
                      '="' +
                      this.domAttributeValue +
                      '"]',
                  ),
                  o = 0;
                o < r.length;
                o++
              ) {
                var a = r.item(o);
                (this.addElement(a), t.push(a));
              }
            return t;
          }),
          (n.setUIEventMetadata = function (t) {
            if (t) {
              var e = this.getInheritedPropery(gt),
                n;
              (e
                ? ((n = Object.create(e)),
                  Object.keys(t).forEach(function (r) {
                    n[r] = babelHelpers.extends({}, e[r], t[r]);
                  }))
                : (n = t),
                this.setInheritedPropery(gt, n));
            }
          }),
          (n.getInheriteUIEventMetadata = function (t) {
            var e;
            return (e = this.getInheritedPropery(gt)) == null ? void 0 : e[t];
          }),
          (n.getMutationEvent = function () {
            return this.$ALSurfaceData$p_1;
          }),
          (n.setMutationEvent = function (t) {
            if (t === null) {
              var e;
              this.$ALSurfaceData$p_2 = null;
            }
            return ((this.$ALSurfaceData$p_1 = t), t);
          }),
          (n.getVisibilityEvent = function () {
            return this.$ALSurfaceData$p_2;
          }),
          (n.setVisibilityEvent = function (t) {
            return t;
          }),
          (n.isRemovable = function () {
            return (
              e.prototype.isRemovable.call(this) &&
              this.$ALSurfaceData$p_1 === null &&
              this.$ALSurfaceData$p_2 === null
            );
          }),
          (n.remove = function () {
            if (!this.isRemovable()) return !1;
            if (this.parent) {
              var e = this.parent.removeChild(this);
              e && this.parent.isRemovable() && this.parent.remove();
            }
            return (ht.delete(this.surface), !0);
          }),
          t
        );
      })(_t);
    yt.root = ft.singlton;
    var Ct = yt.root,
      bt = new (d || (d = o("hyperionUtil"))).SafeGetterSetter(
        "ALSurfaceContext",
      );
    function vt(e) {
      o("hyperionGlobals").assert(!bt.isSet(), "Already initilized");
      var t = (g || (g = o("hyperionReact"))).ReactModule.get();
      return (bt.set(t.createContext(Ct)), bt.get());
    }
    function St() {
      if (!bt.isSet()) return Ct;
      var e = (g || (g = o("hyperionReact"))).ReactModule.get().useContext(
        bt.get(),
      );
      return (
        o("hyperionGlobals").assert(
          !!e,
          "useALSurfaceContext must be used within an ALSurface",
        ),
        e != null ? e : Ct
      );
    }
    var Rt = new d.SafeGetterSetter();
    function Lt(e) {
      return e ? JSON.stringify(e) : "";
    }
    var Et = new d.SafeGetterSetter();
    function kt(e) {
      var t = e.surfaceData,
        n = e.nodeRef,
        r = e.domAttributeName,
        a = e.domAttributeValue,
        i = e.capability,
        l = e.callFlowlet,
        s = e.triggerFlowlet,
        u = e.metadata,
        c = e.isProxy,
        d = Rt.get(),
        m = (g || (g = o("hyperionReact"))).ReactModule.get();
      return (
        Et.get().enableRenderEvents &&
          d.emit("al_surface_render", {
            surface: a,
            surfaceData: t,
            callFlowlet: l,
            triggerFlowlet: s,
            metadata: u,
            isProxy: c,
            capability: i,
          }),
        m.useLayoutEffect(
          function () {
            var e = t.surfaceName,
              o = n.current;
            if (o != null) {
              if (
                (o.setAttribute(r, a),
                t.addElement(o),
                (i == null ? void 0 : i.trackMutation) === !1)
              )
                return function () {
                  t.removeElement(o);
                };
              var m = {
                surface: a,
                surfaceData: t,
                callFlowlet: l,
                triggerFlowlet: s,
                metadata: u,
                element: o,
                isProxy: c,
                capability: i,
              };
              return (
                d.emit("al_surface_mount", m),
                function () {
                  (d.emit(
                    "al_surface_unmount",
                    babelHelpers.extends({}, m, {
                      triggerFlowlet: l.data.triggerFlowlet,
                    }),
                  ),
                    t.removeElement(o));
                }
              );
            }
          },
          [t, r, a, n],
        ),
        e.children
      );
    }
    function It(e) {
      var t = e.capability,
        n = e.domAttributeName,
        r = e.domAttributeValue,
        a = e.surfaceData,
        i = e.children,
        l = (g || (g = o("hyperionReact"))).ReactModule.get(),
        s = e.nodeRef == null,
        u = g.ReactModule.get().useRef();
      if (s) {
        var c,
          d,
          m =
            (c = t == null ? void 0 : t.wrapperStyle) != null
              ? c
              : { display: "contents" };
        i = l.createElement(
          e.wrapperElementType,
          ((d = {}), (d[oe] = "1"), (d[n] = r), (d.style = m), (d.ref = u), d),
          i,
        );
      }
      if (!t || t.trackMutation !== !1 || t.trackVisibilityThreshold) {
        var p,
          _ = e.callFlowlet,
          f = e.metadata,
          h = e.isProxy,
          y = _.data.triggerFlowlet,
          C = (p = e.nodeRef) != null ? p : u;
        i = l.createElement(
          kt,
          {
            nodeRef: C,
            domAttributeName: n,
            domAttributeValue: r,
            surfaceData: a,
            callFlowlet: _,
            triggerFlowlet: y,
            metadata: f,
            isProxy: h,
            capability: t,
          },
          i,
        );
      }
      return l.createElement(bt.get().Provider, { value: a }, i);
    }
    var Tt = function (t) {
      var e,
        n = t.surface,
        r = (g || (g = o("hyperionReact"))).ReactModule.get(),
        a,
        i,
        l,
        s,
        u = St(),
        c = u.surface,
        d = u.nonInteractiveSurface,
        m = t.capability,
        p;
      ((i = (d != null ? d : "") + re + n),
        m != null && m.nonInteractive
          ? ((a = c != null ? c : re), (l = ne), (s = i))
          : ((a = (c != null ? c : "") + re + n), (l = te), (s = a)),
        (p = u.getChild(n)));
      var _ = (e = t.metadata) != null ? e : {},
        f = t.uiEventMetadata,
        h;
      if (p) h = p.callFlowlet;
      else {
        var y;
        ((h = new O.flowletCtor(n, (y = u.callFlowlet) != null ? y : O.root)),
          (h.data.surface = i),
          (p = new yt(n, a, u, i, h, m, _, f, l, s)));
      }
      ((_.original_call_flowlet = h.getFullName()),
        (_.surface_capability = Lt(m)),
        (p.metadata = _),
        p.setUIEventMetadata(f));
      var C = t.renderer ? t.renderer(t.children) : t.children;
      return r.createElement(
        It,
        {
          wrapperElementType: "span",
          capability: m,
          domAttributeName: l,
          domAttributeValue: s,
          surfaceData: p,
          callFlowlet: h,
          metadata: _,
          isProxy: !1,
          nodeRef: t.nodeRef,
        },
        C,
      );
    };
    function Dt(e) {
      (Et.set(e), Rt.set(e.channel), vt());
    }
    var xt;
    (function (e) {
      ((e.MOUSE = "mouse"), (e.KEY = "key"), (e.INPUT = "input"));
    })(xt || (xt = {}));
    var $t = new WeakMap(),
      Pt = {};
    function Nt(e, t) {
      t.reduce(function (t, n, r) {
        return (
          n.forEach(function (n) {
            t[n] = { order: r, groupType: e };
          }),
          t
        );
      }, Pt);
    }
    (Nt(xt.MOUSE, [
      ["mouseover", "mouseenter"],
      ["mousedown", "mouseup", "click"],
      ["mouseout", "mouseleave"],
    ]),
      Nt(xt.INPUT, [["input", "change"]]));
    function Mt(e) {
      return e in Pt;
    }
    function wt(e) {
      var t = e.target,
        n = Pt[e.type];
      if (t instanceof Element && n) {
        var r = $t.get(t);
        if (r && r.eventOrder <= n.order && r.type === n.groupType)
          return (
            (r.eventOrder = n.order),
            (r.eventName = e.type),
            r.groupFlowlet
          );
        var o = n.groupType,
          a = new O.flowletCtor(o, O.root);
        return (
          (r = { groupFlowlet: a, type: o, eventOrder: n.order }),
          $t.set(t, r),
          a
        );
      }
      return O.root;
    }
    var At = new URL("http://undefined");
    function Ft() {
      return At;
    }
    var Ot = new c.Hook();
    function Bt(e, t) {
      t === void 0 && (t = !1);
      try {
        if (At.href !== e) {
          var n = new URL(e, At.href);
          if (At.href !== n.href) {
            ((At = n), Ot.call(At));
            return;
          }
        }
        if (!t) {
          var r, a;
          (r = (a = o("hyperionGlobals").getLogger()).warn) == null ||
            r.call(a, "ignoring url: path didn't change in " + e);
        }
      } catch (e) {
        o("hyperionGlobals").getLogger().error("invalid url");
      }
    }
    if (
      typeof window == "object" &&
      typeof ((s = window.document) == null ? void 0 : s.createElement) ==
        "function" &&
      typeof window.location == "object" &&
      typeof window.location.href == "string"
    ) {
      Bt(window.location.href);
      var Wt = function () {
        return Bt(window.location.href, !0);
      };
      (window.addEventListener("hashchange", Wt),
        window.addEventListener("popstate", Wt),
        typeof window.navigation == "object" &&
          window.navigation.addEventListener("navigate", function (e) {
            Bt(window.location.href, !0);
          }),
        (_ || (_ = o("hyperionDOM"))).replaceState.onAfterCallMapperAdd(Wt),
        _.pushState.onAfterCallMapperAdd(Wt));
    }
    var qt = 500;
    function Ut(e, t) {
      ke(e, t);
    }
    function Vt(e, t, n) {
      var r = y(),
        o = e.eventFilter,
        a = e.interactableElementsOnly,
        i = a === void 0 ? !0 : a;
      if (o && !o(n)) return null;
      var l = null,
        s = null;
      if (i) {
        if (((l = be(n.target, t)), l == null)) return null;
        s = ct(l);
      } else l = n.target instanceof Element ? n.target : null;
      var u,
        c = {};
      if (t === "change" && l)
        switch (l.nodeName) {
          case "INPUT": {
            var d,
              m = l;
            ((u = m.checked + ""),
              (c.type = (d = m.getAttribute("type")) != null ? d : ""));
            break;
          }
          case "SELECT": {
            var p = l;
            ((u = p.value),
              (c.type = "select"),
              (c.text = p.options[p.selectedIndex].text));
            break;
          }
        }
      return {
        domEvent: n,
        event: t,
        element: l,
        targetElement: n.target instanceof Element ? n.target : null,
        eventTimestamp: r,
        isTrusted: n.isTrusted,
        autoLoggingID: s,
        metadata: c,
        value: u,
        pageURI: Ft(),
      };
    }
    var Ht;
    function Gt() {
      var e;
      return (e = Ht) == null ? void 0 : e.data;
    }
    function zt(e) {
      var t = e.uiEvents,
        n = e.channel,
        r = O;
      t.forEach(function (e) {
        var t = e.eventName,
          i = e.cacheElementReactInfo,
          l = i === void 0 ? !1 : i,
          s = e.useCachedElementText,
          u = s === void 0 ? !/click|change|input|key/.test(t) : s,
          c = e.enableElementTextExtraction,
          d = c === void 0 ? !1 : c;
        if (!Te(t)) {
          var f = function (s) {
            var i,
              c,
              _ = Vt(e, t, s);
            if (_) {
              var f = _.element,
                g = _.targetElement,
                h = _.autoLoggingID,
                y = ae(g),
                C = t + "(",
                b = "",
                v = null;
              if (y) {
                var S;
                ((C += b + "surface=" + y), (b = "&"), (v = yt.get(y)));
                var R =
                  (S = v) == null ? void 0 : S.getInheriteUIEventMetadata(t);
                R && Object.assign(_.metadata, R);
              }
              (h && (C += b + "element=" + h), (C += ")"));
              var L = new r.flowletCtor(C, wt(s));
              y && ((L.data.surface = y), (L.data.triggerUIEventName = t));
              var E = o("hyperionGlobals").getFlags().preciseTriggerFlowlet
                  ? r.top()
                  : L,
                k = null;
              if (g && l) {
                var I = Y.getOrCreate(g);
                k = I.getReactComponentData();
              }
              var T = d ? He(f, y, t, u) : He(null, null),
                D = babelHelpers.extends(
                  {},
                  _,
                  {
                    callFlowlet: E,
                    triggerFlowlet: L,
                    surface: y,
                    surfaceData: v,
                  },
                  T,
                  {
                    reactComponentName: (i = k) == null ? void 0 : i.name,
                    reactComponentStack: (c = k) == null ? void 0 : c.stack,
                  },
                );
              (a(D),
                (p || (p = o("hyperionCore"))).intercept(s),
                (m || (m = o("hyperionFlowletCore"))).setTriggerFlowlet(s, L),
                n.emit("al_ui_event_capture", D));
            }
          };
          (_ || (_ = o("hyperionDOM"))).stopPropagation.onBeforeCallObserverAdd(
            function () {
              Ht != null &&
                Ht.data.domEvent === this &&
                ((Ht.data.metadata.propagation_was_stopped = "true"),
                Ht.timedEmitter.run());
            },
          );
          var g = function (o) {
            var r = Vt(e, t, o);
            if (r && (n.emit("al_ui_event_bubble", r), Ht != null)) {
              var a = Ht,
                i = a.data,
                l = a.timedEmitter;
              i.event === t &&
                i.domEvent.target === o.target &&
                (Object.assign(i.metadata, r.metadata), l.run());
            }
          };
          Ut(t, { captureHandler: f, bubbleHandler: g });
        }
      });
      function a(e) {
        if (Ht != null) {
          var t = Ht,
            r = t.timedEmitter;
          r.run();
        }
        var a = babelHelpers.extends({}, e, { eventIndex: P() });
        Ht = {
          data: a,
          timedEmitter: new (o("hyperionTimedTrigger").TimedTrigger)(function (
            e,
          ) {
            ((a.metadata.has_timed_out_before_bubble = "" + e),
              n.emit("al_ui_event", a),
              (Ht = null));
          }, qt),
        };
      }
    }
    function jt(e) {
      var t = e.channel;
      function n(e, t) {
        var n = window.getComputedStyle(e);
        Array.from(n).forEach(function (e) {
          return t.style.setProperty(
            e,
            n.getPropertyValue(e),
            n.getPropertyPriority(e),
          );
        });
      }
      function r(e) {
        var t = e.cloneNode();
        if (t instanceof HTMLElement && e instanceof HTMLElement) {
          n(e, t);
          for (var o = e.firstChild; o; o = o.nextSibling) t.appendChild(r(o));
        }
        return t;
      }
      function o(e) {
        var n = e.element;
        if (n) {
          var o = r(n),
            a = o.outerHTML,
            i = B(
              t,
              { event_name: "dom_snapshot", snapshot: a },
              { relatedEventIndex: e.eventIndex },
            );
          ((e.metadata.snapshot_event_index = "" + i.eventIndex),
            Z(e, "autologging", { snapshot: a }));
        }
      }
      e.eventConfig.forEach(function (e) {
        switch (e) {
          case "al_ui_event": {
            t.addListener("al_ui_event", function (e) {
              e.event === "click" && o(e);
            });
            break;
          }
          case "al_surface_visibility_event": {
            t.addListener("al_surface_visibility_event", o);
            break;
          }
        }
      });
    }
    function Kt(e) {
      var t = e.channel,
        n = O,
        r = e.uiEvents.find(function (e) {
          return e.eventName === "change";
        });
      if (!r || r.eventName !== "change") return;
      var a = r.cacheElementReactInfo,
        i = r.includeInitialDefaultState,
        l = i === void 0 ? !0 : i,
        s = r.includeInitialDefaultDisabledState,
        u = s === void 0 ? !1 : s,
        c = r.enableElementTextExtraction,
        d = c === void 0 ? !1 : c,
        m = r.interactableElementsOnly ? null : "click";
      function p(e) {
        var r,
          o,
          i = e.element,
          l = e.surface,
          s = null;
        if (a) {
          var u = Y.getOrCreate(i);
          s = u.getReactComponentData();
        }
        var c = d ? He(i, l, m, !0) : He(null, null),
          p = n.top();
        t.emit(
          "al_ui_event",
          babelHelpers.extends(
            {
              event: "change",
              domEvent: new CustomEvent("change"),
              isTrusted: !1,
            },
            e,
            {
              targetElement: e.element,
              eventIndex: P(),
              eventTimestamp: y(),
              autoLoggingID: ct(i),
              callFlowlet: p,
              triggerFlowlet: p.data.triggerFlowlet,
            },
            c,
            {
              reactComponentName: (r = s) == null ? void 0 : r.name,
              reactComponentStack: (o = s) == null ? void 0 : o.stack,
              pageURI: Ft(),
            },
          ),
        );
      }
      var f = (function () {
        function e(e) {
          try {
            return (document.querySelectorAll(e), e);
          } catch (t) {}
          return null;
        }
        if (u) {
          var t, n;
          return (t =
            (n = e(
              "input[type=radio][checked], input[type=checkbox], select:has(option[selected])",
            )) != null
              ? n
              : e(
                  "input[type=radio][checked], input[type=checkbox], select",
                )) != null
            ? t
            : "input[type=radio], input[type=checkbox], select";
        } else {
          var r, o;
          return (r =
            (o = e(
              "input[type=radio][checked], input[type=checkbox][checked], select:has(option[selected])",
            )) != null
              ? o
              : e(
                  "input[type=radio][checked], input[type=checkbox][checked], select",
                )) != null
            ? r
            : "input[type=radio], input[type=checkbox], select";
        }
      })();
      function g(e, t, n) {
        var r,
          o = t.querySelectorAll(f);
        if (o.length)
          for (
            var a = (r = n.getMutationEvent()) == null ? void 0 : r.eventIndex,
              i = 0;
            i < o.length;
            ++i
          ) {
            var l = o[i],
              s = ie(l);
            if (s === t)
              switch (l.nodeName) {
                case "INPUT": {
                  var c = l;
                  if (u || c.checked) {
                    var d;
                    p({
                      surface: e,
                      surfaceData: n,
                      element: l,
                      relatedEventIndex: a,
                      value: String(c.checked),
                      metadata: {
                        type: (d = c.getAttribute("type")) != null ? d : "",
                        is_default: "true",
                      },
                    });
                  }
                  break;
                }
                case "SELECT": {
                  var m = l;
                  m.selectedIndex > -1 &&
                    p({
                      surface: e,
                      surfaceData: n,
                      element: l,
                      relatedEventIndex: a,
                      value: m.value,
                      metadata: {
                        type: "select",
                        text: m.options[m.selectedIndex].text,
                        is_default: "true",
                      },
                    });
                  break;
                }
              }
          }
      }
      l &&
        t.addListener("al_surface_mount", function (e) {
          var t;
          if (!((t = e.capability) != null && t.nonInteractive)) {
            var n = e.surface,
              r = e.element,
              o = e.surfaceData;
            !n == null || !r || !o || g(n, r, o);
          }
        });
      var h = null;
      (t.addListener("al_surface_mutation_event", function (e) {
        e.event === "mount_component" &&
          (h = { event: "mount_component", eventIndex: e.eventIndex });
      }),
        t.addListener("al_ui_event", function (e) {
          e.event === "click"
            ? (h = { event: "ui_event", eventIndex: e.eventIndex })
            : (h = null);
        }),
        (_ || (_ = o("hyperionDOM"))).checked.setter.onBeforeCallObserverAdd(
          function (e) {
            var t, n, r, o;
            if (this.checked !== e) {
              var a = ae(this);
              if (a) {
                var i =
                  (t = (n = h) == null ? void 0 : n.eventIndex) != null
                    ? t
                    : -1;
                p({
                  element: this,
                  surface: a,
                  surfaceData: a ? yt.get(a) : null,
                  relatedEventIndex: i,
                  value: "" + e,
                  metadata: {
                    type: (r = this.getAttribute("type")) != null ? r : "",
                    old_value: this.checked + "",
                    is_default:
                      ((o = h) == null ? void 0 : o.event) === "mount_component"
                        ? "true"
                        : "false",
                  },
                });
              }
            }
          },
        ));
    }
    function Qt(e) {
      (m || (m = o("hyperionFlowletCore"))).onFlowletInit.add(function (t) {
        e.channel.emit("al_flowlet_event", { flowlet: t, metadata: {} });
      });
    }
    function Xt(e) {
      var t = e.channel,
        n = e.uiEvents,
        r = n.find(function (e) {
          return e.eventName === "mouseover";
        });
      if (r == null || r.eventName !== "mouseover") return;
      var o = r.durationThresholdToEmitHoverEvent;
      if (o == null) return;
      var a = null;
      t.addListener("al_ui_event_capture", function (e) {
        var t;
        if (e.event === "mouseover") {
          var n, r;
          (((n = a) == null ? void 0 : n.targetElement) ===
            ((r = e.domEvent) == null ? void 0 : r.relatedTarget) &&
            a != null &&
            i(a, e, o),
            (a = e));
        } else
          a != null &&
            (e.event === "click" || e.event === "mousedown") &&
            (t = e.element) != null &&
            t.contains(a.targetElement) &&
            (a != null && i(a, e, o), (a = null));
      });
      function i(e, n, r) {
        var o = n.eventTimestamp - e.eventTimestamp;
        if (o > r) {
          var a = e.domEvent;
          t.emit(
            "al_ui_event",
            babelHelpers.extends({}, e, {
              metadata: babelHelpers.extends({}, e.metadata, {
                hover_duration_ms: o.toString(),
              }),
              domEvent: a,
              eventIndex: P(),
              event: "hover",
            }),
          );
        }
      }
    }
    function Yt(e) {
      return new URL(e, "http://undefined");
    }
    function Jt(e, t) {
      var n = e.indexOf("?") !== -1 ? "&" : "?",
        r = decodeURIComponent(t.toString());
      return "" + e + n + r;
    }
    var Zt = "requestInfo";
    function en() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      var r = t[0],
        o = t[1],
        a;
      if (typeof r == "string") {
        var i;
        a = {
          body: o == null ? void 0 : o.body,
          method: (i = o == null ? void 0 : o.method) != null ? i : "GET",
          url: r,
          uri: Yt(r),
        };
      } else
        r instanceof Request
          ? (a = { body: r.body, method: r.method, url: r.url, uri: Yt(r.url) })
          : (a = { method: "GET", url: r.href, uri: r });
      return a;
    }
    function tn(e) {
      var t = e.channel,
        n = e.requestUrlMarker,
        r = O;
      (n &&
        (_ || (_ = o("hyperionDOM"))).fetch.onBeforeCallMapperAdd(function (e) {
          var t = new URLSearchParams(),
            r = e[0];
          if (typeof r == "string") {
            var o,
              a = e[1];
            (n(
              {
                method: (o = a == null ? void 0 : a.method) != null ? o : "GET",
                url: r,
              },
              t,
            ),
              (e[0] = Jt(r, t)));
          } else
            r instanceof Request &&
              (n(r, t),
              (e[0] = new Request(Jt(r.url, t), {
                credentials: r.credentials,
                headers: r.headers,
                integrity: r.integrity,
                keepalive: r.keepalive,
                method: r.method,
                mode: r.mode,
                redirect: r.redirect,
                referrer: r.referrer,
                referrerPolicy: r.referrerPolicy,
                signal: r.signal,
              })));
          return e;
        }),
        (_ || (_ = o("hyperionDOM"))).fetch.onBeforeAndAfterCallMapperAdd(
          function (n) {
            var a,
              i = n[0],
              l = n[1],
              s,
              u = en(i, l);
            if (!e.requestFilter || e.requestFilter(u)) {
              var c = r.top();
              t.emit(
                "al_network_request",
                (s = babelHelpers.extends(
                  {
                    initiatorType: "fetch",
                    event: "network_request",
                    eventTimestamp: y(),
                    eventIndex: P(),
                    callFlowlet: c,
                    triggerFlowlet: c == null ? void 0 : c.data.triggerFlowlet,
                  },
                  u,
                  { metadata: {} },
                )),
              );
            } else s = null;
            var d = (a = r.top()) == null ? void 0 : a.data.triggerFlowlet,
              _ = new r.flowletCtor(
                "fetch(method=" + u.method + "&url=" + u.uri.pathname + ")",
                d,
              );
            return function (e) {
              return (
                (m || (m = o("hyperionFlowletCore"))).setTriggerFlowlet(e, _),
                s &&
                  ((p || (p = o("hyperionCore"))).intercept(
                    e,
                    p.IPromisePrototype,
                  ),
                  p.setVirtualPropertyValue(e, Zt, s),
                  e.then(function (n) {
                    var a,
                      i = (
                        p || (p = o("hyperionCore"))
                      ).getVirtualPropertyValue(e, Zt);
                    o("hyperionGlobals").assert(
                      i != null,
                      "Unexpected situation! Request info missing from fetch promise object",
                    );
                    var l = i == null ? void 0 : i.callFlowlet;
                    (o("hyperionGlobals").assert(
                      _ ===
                        ((a = r.top()) == null
                          ? void 0
                          : a.data.triggerFlowlet),
                      "Broken trigger flowlet chain!",
                    ),
                      t.emit("al_network_response", {
                        initiatorType: "fetch",
                        event: "network_response",
                        eventTimestamp: y(),
                        eventIndex: P(),
                        relatedEventIndex: i.eventIndex,
                        callFlowlet: l,
                        triggerFlowlet: _,
                        requestEvent: i,
                        response: n,
                        metadata: {},
                      }));
                  })),
                e
              );
            };
          },
        ));
    }
    function nn(e) {
      var t = e.channel,
        n = e.requestUrlMarker,
        r = O;
      (n &&
        (_ || (_ = o("hyperionDOM"))).open.onBeforeCallMapperAdd(function (e) {
          var t = new URLSearchParams(),
            r = e[0],
            o = e[1];
          return (
            typeof o == "string"
              ? (n({ method: r, url: o }, t), (e[1] = Jt(o, t)))
              : o instanceof URL &&
                n({ method: r, url: o.href }, o.searchParams),
            e
          );
        }),
        (_ || (_ = o("hyperionDOM"))).open.onBeforeCallObserverAdd(
          function (e, t) {
            var n,
              a =
                typeof t == "string"
                  ? { method: e, url: t, uri: Yt(t) }
                  : { method: e, url: t.href, uri: t };
            (p || (p = o("hyperionCore"))).setVirtualPropertyValue(this, Zt, a);
            var i = (n = r.top()) == null ? void 0 : n.data.triggerFlowlet,
              l = new r.flowletCtor(
                "xhr(method=" + e + "&url=" + a.uri.pathname + ")",
                i,
              );
            (m || (m = o("hyperionFlowletCore"))).setTriggerFlowlet(this, l);
          },
        ),
        _.send.onBeforeCallObserverAdd(function (n) {
          var a = this,
            i = (p || (p = o("hyperionCore"))).getVirtualPropertyValue(
              this,
              Zt,
            );
          o("hyperionGlobals").assert(
            i != null,
            "Unexpected situation! Request info is missing from xhr object",
          );
          var l =
              n instanceof Document
                ? i
                : babelHelpers.extends({}, i, { body: n }),
            s = r.top(),
            u = (m || (m = o("hyperionFlowletCore"))).getTriggerFlowlet(this);
          if (!e.requestFilter || e.requestFilter(l)) {
            var c;
            (t.emit(
              "al_network_request",
              (c = babelHelpers.extends(
                {
                  initiatorType: "xmlhttprequest",
                  event: "network_request",
                  eventTimestamp: y(),
                  eventIndex: P(),
                  callFlowlet: s,
                  triggerFlowlet: u,
                },
                l,
                { metadata: {} },
              )),
            ),
              this.addEventListener(
                "loadend",
                function (e) {
                  var n;
                  (o("hyperionGlobals").assert(
                    e.target === a,
                    "Invalid xhr target for loadend event",
                  ),
                    o("hyperionGlobals").assert(
                      u ===
                        ((n = r.top()) == null
                          ? void 0
                          : n.data.triggerFlowlet),
                      "top trigger flowlet on the stack not set correctly!",
                    ),
                    t.emit("al_network_response", {
                      initiatorType: "xmlhttprequest",
                      event: "network_response",
                      eventTimestamp: y(),
                      eventIndex: P(),
                      relatedEventIndex: c.eventIndex,
                      callFlowlet: s,
                      triggerFlowlet: u,
                      requestEvent: c,
                      response: a,
                      metadata: {},
                    }));
                },
                { once: !0 },
              ));
          }
        }));
    }
    function rn(e) {
      (tn(e), nn(e));
    }
    function on(e) {
      var t,
        n = e.channel,
        r = e.cacheElementReactInfo,
        a = e.enableElementTextExtraction,
        i = a === void 0 ? !1 : a,
        l = O,
        s =
          (t = o("hyperionGlobals").getFlags().enableSurfaceDataGC) != null
            ? t
            : !1;
      function u(e, t) {
        var o = y(),
          a = e.element,
          u = e.surface,
          c = e.metadata,
          d = e.surfaceData,
          m = l.top();
        if (
          !(!(a instanceof HTMLElement) || /LINK|SCRIPT/.test(a.nodeName)) &&
          u != null
        ) {
          var p = d.getMutationEvent();
          switch (t) {
            case "added": {
              if (p)
                a === p.element
                  ? "" + u
                  : d.getInheritedPropery("hasDuplicates") ||
                    ("" + u,
                    p.element,
                    d.setInheritedPropery("hasDuplicates", !0));
              else {
                var _,
                  f,
                  g = null;
                if (r) {
                  var h = Y.getOrCreate(a);
                  g = h.getReactComponentData();
                }
                var C = i ? He(a, u) : He(null, null);
                (m &&
                  (c.add_call_flowlet = m == null ? void 0 : m.getFullName()),
                  n.emit(
                    "al_surface_mutation_event",
                    (p = d.setMutationEvent(
                      babelHelpers.extends(
                        {},
                        e,
                        {
                          event: "mount_component",
                          eventTimestamp: o,
                          eventIndex: P(),
                          surface: u,
                          surfaceData: d,
                          element: a,
                          autoLoggingID: ct(a),
                          reactComponentName: (_ = g) == null ? void 0 : _.name,
                          reactComponentStack:
                            (f = g) == null ? void 0 : f.stack,
                        },
                        C,
                        { metadata: c, pageURI: Ft() },
                      ),
                    )),
                  ));
              }
              break;
            }
            case "removed": {
              if (p && p.element === a && p.event === "mount_component") {
                var b = o;
                (m && (p.metadata.remove_call_flowlet = m.getFullName()),
                  n.emit(
                    "al_surface_mutation_event",
                    d.setMutationEvent(
                      babelHelpers.extends({}, p, {
                        event: "unmount_component",
                        eventTimestamp: b,
                        eventIndex: P(),
                        relatedEventIndex: p.eventIndex,
                        mountedDuration: (b - p.eventTimestamp) / 1e3,
                        mountEvent: p,
                        triggerFlowlet: e.triggerFlowlet,
                      }),
                    ),
                  ),
                  d.setMutationEvent(null),
                  s && d.remove());
              } else d.getInheritedPropery("hasDuplicates") || "" + u;
              break;
            }
          }
        }
      }
      (n.addListener("al_surface_mount", function (e) {
        !e.isProxy && u(e, "added");
      }),
        n.addListener("al_surface_unmount", function (e) {
          !e.isProxy && u(e, "removed");
        }));
    }
    function an(e) {
      var t = e.children,
        n = e.container,
        r = St();
      if (r.surface == null) return t;
      var a = r.domAttributeName,
        i = r.domAttributeValue,
        l = r.capability,
        s = r.callFlowlet,
        u = r.metadata,
        c = (g || (g = o("hyperionReact"))).ReactModule.get().useRef();
      return (
        n instanceof Element &&
          (n.childElementCount === 0 || n.getAttribute(a) === i) &&
          (n.setAttribute(a, i), (c.current = n)),
        g.ReactModule.get().createElement(
          It,
          {
            wrapperElementType: n instanceof SVGElement ? "g" : "span",
            capability: l,
            domAttributeName: a,
            domAttributeValue: i,
            surfaceData: r,
            callFlowlet: s,
            metadata: u,
            isProxy: !0,
            nodeRef: c.current != null ? c : null,
          },
          t,
        )
      );
    }
    function ln(e) {
      var t = e.react.IReactDOMModule;
      if (t instanceof (u || (u = n("Promise")))) {
        t.then(function (t) {
          ln(
            babelHelpers.extends({}, e, {
              react: babelHelpers.extends({}, e.react, { IReactDOMModule: t }),
            }),
          );
        });
        return;
      }
      t.createPortal.onBeforeCallMapperAdd(function (t) {
        var n = t[0],
          r = t[1];
        return (
          n != null &&
            (t[0] = (
              g || (g = o("hyperionReact"))
            ).ReactModule.get().createElement(
              an,
              babelHelpers.extends({}, e, { container: r }),
              n,
            )),
          t
        );
      });
    }
    var sn = "_vis_observer",
      un = "_vis_surfacedata";
    function cn(e) {
      var t = e.channel,
        n = o("hyperionGlobals").getFlags().enableDynamicChildTracking === !0,
        r = (function () {
          function e() {
            this.map = new Map();
          }
          var t = e.prototype;
          return (
            (t.get = function (t) {
              return this.map.get(t);
            }),
            (t.set = function (t, n) {
              var e = this.map.get(t);
              e ? e.push(n) : ((e = []), this.map.set(t, [n]));
            }),
            (t.delete = function (t, n) {
              var e = this.map.get(t);
              if (e) {
                var r = e.indexOf(n);
                r > -1 &&
                  ((e[r] = e[e.length - 1]),
                  (e.length -= 1),
                  e.length === 0 && this.map.delete(t));
              }
            }),
            (t[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] =
              function () {
                return this.map[
                  typeof Symbol == "function" ? Symbol.iterator : "@@iterator"
                ]();
              }),
            e
          );
        })(),
        a = new r(),
        i = new r(),
        l = new Map();
      function s(e) {
        if (ue(e)) {
          for (var t = [], n = e.firstElementChild; n; n = n.nextElementSibling)
            ue(n) || t.push(n);
          if (t.length > 0) return t;
          for (var r = e.firstElementChild; r; r = r.nextElementSibling) {
            var o = s(r);
            if (o.length > 0) return o;
          }
          return [];
        } else return [e];
      }
      function u(e, t, r, l) {
        (l === void 0 && (l = !0),
          l && e.observe(t),
          n &&
            ((p || (p = o("hyperionCore"))).setVirtualPropertyValue(t, sn, e),
            p.setVirtualPropertyValue(t, un, r)),
          a.set(t, r),
          i.set(r, t));
      }
      function c(e, t, r) {
        (e.unobserve(t),
          n &&
            ((p || (p = o("hyperionCore"))).setVirtualPropertyValue(
              t,
              sn,
              null,
            ),
            p.setVirtualPropertyValue(t, un, null)),
          a.delete(t, r),
          i.delete(r, t));
      }
      var d = null;
      n &&
        (d = new MutationObserver(function (e) {
          for (var t of e)
            if (t.type === "childList") {
              var n = t.target,
                r = (p || (p = o("hyperionCore"))).getVirtualPropertyValue(
                  n,
                  sn,
                ),
                i = p.getVirtualPropertyValue(n, un);
              if (!r || !i) return;
              if (
                (t.removedNodes.length > 0 && _(r, n, i, t.removedNodes),
                t.addedNodes.length > 0)
              ) {
                var l = a.get(n);
                if (l && l.includes(i)) {
                  c(r, n, i);
                  var d = s(n);
                  if (d.length > 0)
                    for (var m = 0; m < d.length; ++m) {
                      u(r, d[m], i);
                      break;
                    }
                  else u(r, n, i);
                }
              }
            }
        }));
      function m(e, t, r) {
        var o = s(t);
        if (o.length > 0) for (var a = 0; a < o.length; ++a) u(e, o[a], r);
        else if (n) {
          var i;
          (u(e, t, r, !1), (i = d) == null || i.observe(t, { childList: !0 }));
        }
      }
      function _(e, t, n, r) {
        for (var o = !1, i = 0; i < r.length; i++) {
          var l = r[i];
          if (l.nodeType === Node.ELEMENT_NODE) {
            var s = l,
              u = a.get(s);
            u && u.includes(n) && (c(e, s, n), (o = !0));
          }
        }
        o && m(e, t, n);
      }
      function f(e, t, n) {
        var r = h(n);
        m(r, t, e);
      }
      function g(e, t, r) {
        var o = h(r),
          a = s(t);
        if (a.length > 0) for (var i = 0; i < a.length; ++i) c(o, a[i], e);
        else n && c(o, t, e);
      }
      (t.addListener("al_surface_mutation_event", function (e) {
        var t;
        if ((t = e.capability) != null && t.trackVisibilityThreshold)
          switch (e.event) {
            case "mount_component": {
              f(
                e.surfaceData,
                e.element,
                e.capability.trackVisibilityThreshold,
              );
              break;
            }
            case "unmount_component": {
              g(
                e.surfaceData,
                e.element,
                e.capability.trackVisibilityThreshold,
              );
              break;
            }
          }
      }),
        t.addListener("al_surface_mount", function (e) {
          var t;
          !e.isProxy ||
            !((t = e.capability) != null && t.trackVisibilityThreshold) ||
            !e.element ||
            f(e.surfaceData, e.element, e.capability.trackVisibilityThreshold);
        }),
        t.addListener("al_surface_unmount", function (e) {
          var t;
          !e.isProxy ||
            !((t = e.capability) != null && t.trackVisibilityThreshold) ||
            g(e.surfaceData, e.element, e.capability.trackVisibilityThreshold);
        }));
      function h(e) {
        var n = l.get(e);
        return (
          n ||
            ((n = new IntersectionObserver(
              function (e, n) {
                var i = new r();
                for (var l of e) {
                  var s = l.target,
                    u = a.get(s);
                  if (!u) {
                    o("hyperionGlobals").assert(
                      !1,
                      "Unexpected situation! tracking visibility of unmounted surface",
                    );
                    continue;
                  }
                  for (var c = 0; c < u.length; ++c) {
                    var d = u[c];
                    d.getMutationEvent()
                      ? i.set(d, l)
                      : "" + d.nonInteractiveSurface;
                  }
                }
                for (var m of i) {
                  var p = m[0],
                    _ = m[1];
                  {
                    var f = _[0];
                    _.length > 1;
                    var g = p.getMutationEvent();
                    o("hyperionGlobals").assert(
                      g != null,
                      "Invalid situation! Surface visibility change without mutation event first",
                    );
                    var h = f.isIntersecting;
                    (t.emit(
                      "al_surface_visibility_event",
                      p.setVisibilityEvent(
                        babelHelpers.extends(
                          {},
                          h
                            ? { event: "surface_visible", isIntersecting: h }
                            : { event: "surface_hidden", isIntersecting: h },
                          {
                            eventTimestamp: y.fromRelativeTime(f.time),
                            eventIndex: P(),
                            relatedEventIndex: g.eventIndex,
                            surface: p.nonInteractiveSurface,
                            surfaceData: p,
                            element: g.element,
                            autoLoggingID: g.autoLoggingID,
                            metadata: babelHelpers.extends({}, p.metadata, {
                              emit_time: "" + y(),
                            }),
                            callFlowlet: g.callFlowlet,
                            triggerFlowlet: g.triggerFlowlet,
                            intersectionEntry: f,
                            pageURI: g.pageURI,
                          },
                        ),
                      ),
                    ),
                      h || p.setVisibilityEvent(null));
                  }
                }
              },
              { threshold: e },
            )),
            l.set(e, n)),
          n
        );
      }
    }
    var dn = new (o("hyperionTestAndSet").TestAndSet)();
    function mn(e) {
      if (!dn.testAndSet()) {
        var t = e.channel,
          n = O,
          r = new n.flowletCtor("pageload", n.root);
        r.data.triggerFlowlet = r;
        var a = new ((function () {
          function e() {
            this.$1 = new Set();
          }
          var t = e.prototype;
          return (
            (t.add = function (t) {
              if (!t.parent && t !== t.data.triggerFlowlet) {
                var e;
                (this.$1.add(t),
                  (e = t.data).triggerFlowlet || (e.triggerFlowlet = r));
              }
              return this;
            }),
            (t.delete = function (t) {
              return !t.parent && t.data.surface ? !1 : this.$1.delete(t);
            }),
            (t.values = function () {
              return this.$1;
            }),
            e
          );
        })())();
        a.add(n.root);
        var i = function (t, n) {
          if (t) {
            for (var e of a.values()) e.data.triggerFlowlet = t;
            r = t;
          }
        };
        (i(r, null),
          t.addListener("al_ui_event_capture", function (e) {
            i(e.triggerFlowlet, e.surface);
          }));
        var l = "isTriggerFlowletSetup";
        if (
          ((
            _ || (_ = o("hyperionDOM"))
          ).addEventListener.onBeforeCallObserverAdd(function (e, t) {
            Mt(e) &&
              !Te(e) &&
              this instanceof Element &&
              !(p || (p = o("hyperionCore"))).getVirtualPropertyValue(
                this,
                l,
              ) &&
              ((p || (p = o("hyperionCore"))).setVirtualPropertyValue(
                this,
                l,
                !0,
              ),
              (_ || (_ = o("hyperionDOM"))).addEventListener.getOriginal().call(
                this,
                e,
                function (t) {
                  if (
                    !(m || (m = o("hyperionFlowletCore"))).getTriggerFlowlet(t)
                  ) {
                    var r = wt(t),
                      a = new n.flowletCtor(e + "(ts=" + y() + ")", r);
                    (m || (m = o("hyperionFlowletCore"))).setTriggerFlowlet(
                      t,
                      a,
                    );
                  }
                },
                !0,
              ));
          }),
          e.enablePerSurfaceTracking)
        ) {
          var s = new Map(),
            u = (p || (p = o("hyperionCore"))).interceptFunction(i);
          ((i = u.interceptor),
            u.onBeforeCallObserverAdd(function (e, t) {
              if (t && e) {
                var n = s.get(t);
                n && (n.data.triggerFlowlet = e);
              }
            }),
            t.addListener("al_surface_mount", function (e) {
              var t = e.surface,
                n = e.callFlowlet;
              s.set(t, n);
              for (var r = n; r.parent; ) r = r.parent;
              a.add(r);
            }),
            t.addListener("al_surface_unmount", function (e) {
              (s.delete(e.surface), a.delete(e.callFlowlet));
            }));
        }
        e.enableFlowletConstructorTracking &&
          ((n.root.data.isRooted = !0),
          (m || (m = o("hyperionFlowletCore"))).onFlowletInit.add(function (e) {
            (e.data.isRooted || e.getFullName(), e.parent || a.add(e));
          }));
        var c = e.react.IReactModule;
        if (
          (e.enableReactUseCallbackTracking &&
            [c.useCallback].forEach(function (e) {
              e.onAfterCallMapperAdd(function (t) {
                return n.wrap(t, e.name);
              });
            }),
          [c.useEffect, c.useLayoutEffect]
            .filter(function (t) {
              return (
                (e.enableReactUseEffectTracking && t === c.useEffect) ||
                (e.enableReactUseLayoutEffectTracking &&
                  t === c.useLayoutEffect)
              );
            })
            .forEach(function (e) {
              e.onBeforeCallMapperAdd(function (t) {
                t[0] = n.wrap(t[0], e.name);
                var r = (p || (p = o("hyperionCore"))).getFunctionInterceptor(
                  t[0],
                );
                return (
                  r &&
                    !r.testAndSet(l) &&
                    r.onAfterCallMapperAdd(function (t) {
                      return t && n.wrap(t, e.name + "_cleanup");
                    }),
                  t
                );
              });
            }),
          [c.useState, c.useReducer]
            .filter(function (t) {
              return (
                (e.enableReactUseStateTracking && t === c.useState) ||
                (e.enableReactUseReducerTracking && t === c.useReducer)
              );
            })
            .forEach(function (e) {
              e.onAfterCallMapperAdd(function (t) {
                t[1] = n.wrap(t[1], e.name);
                var r = (p || (p = o("hyperionCore"))).getFunctionInterceptor(
                  t[1],
                );
                return (
                  r &&
                    !r.testAndSet(l) &&
                    (r == null ||
                      r.onBeforeCallObserverAdd(function () {
                        var e,
                          t =
                            (e = n.top()) == null
                              ? void 0
                              : e.data.triggerFlowlet;
                        i(t, null);
                      })),
                  t
                );
              });
            }),
          e.enableReactSetStateTracking &&
            (o("hyperionGlobals").assert(
              e.react.enableInterceptClassComponentMethods,
              "Trigger Flowlet would need interception of class component methods",
            ),
            (g || (g = o("hyperionReact"))).onReactClassComponentIntercept.add(
              function (e) {
                var t = e.setState;
                t.testAndSet(l) ||
                  t.onBeforeCallObserverAdd(function () {
                    var e,
                      t =
                        (e = n.top()) == null ? void 0 : e.data.triggerFlowlet;
                    i(t, null);
                  });
              },
            )),
          e.enableReactMethodFlowlet)
        ) {
          var d = "isFlowletSetup";
          ((g || (g = o("hyperionReact"))).onReactClassComponentIntercept.add(
            function (e) {
              var t = e.ctor,
                r = t.getOriginal();
              !r.contextType &&
                !r.contextTypes &&
                ((r.contextType = bt),
                (t.interceptor.contextType = bt),
                t.onAfterCallObserverAdd(function (e) {
                  var t;
                  e._callFlowlet =
                    (t = e.context) == null ? void 0 : t.callFlowlet;
                }));
              var o = [
                e.render,
                e.componentWillMount,
                e.componentDidMount,
                e.componentWillReceiveProps,
                e.shouldComponentUpdate,
                e.componentWillUpdate,
                e.componentDidUpdate,
                e.componentWillUnmount,
                e.componentDidCatch,
              ];
              o.forEach(function (e) {
                e.testAndSet(d) ||
                  (e.onBeforeCallObserverAdd(function () {
                    var e = this._callFlowlet;
                    e && n.push(e);
                  }),
                  e.onAfterCallObserverAdd(function () {
                    var e = this._callFlowlet;
                    e && n.pop(e);
                  }));
              });
            },
          ),
            g.onReactFunctionComponentIntercept.add(function (e) {
              e.testAndSet(d) ||
                e.onBeforeAndAfterCallMapperAdd(function (e) {
                  var t = e[0],
                    r = St(),
                    o = r == null ? void 0 : r.callFlowlet;
                  return o
                    ? (n.push(o),
                      function (e) {
                        return (n.pop(o), e);
                      })
                    : function (e) {
                        return e;
                      };
                });
            }));
        }
      }
    }
    var pn = new d.SafeGetterSetter("AutoLogging options");
    function _n(e) {
      var t;
      if (pn.isSet()) return !1;
      pn.set(e);
      var n = e.channel;
      if (e.plugins) {
        var r = new (o("hyperionChannel").Channel)();
        (r.pipe(e.channel),
          e.plugins.forEach(function (e) {
            return e == null ? void 0 : e(r);
          }),
          (n = r));
      }
      e.componentNameValidator && V(e.componentNameValidator);
      var a = { channel: n };
      typeof o("hyperionGlobals").globalScope != "undefined" &&
        (o("hyperionGlobals").globalScope == null ||
        (t = o("hyperionGlobals").globalScope.document) == null
          ? void 0
          : t.createElement) != null &&
        ((f || (f = o("hyperionFlowlet"))).initFlowletTrackers(O),
        e.triggerFlowlet &&
          mn(babelHelpers.extends({ react: e.react }, a, e.triggerFlowlet)));
      var i = e.react;
      if (typeof i.enableInterceptClassComponentConstructor != "boolean") {
        var l;
        i.enableInterceptClassComponentConstructor =
          (l = e.triggerFlowlet) == null ? void 0 : l.enableReactMethodFlowlet;
      }
      if (typeof i.enableInterceptClassComponentMethods != "boolean") {
        var s, u;
        i.enableInterceptClassComponentMethods =
          ((s = e.triggerFlowlet) == null
            ? void 0
            : s.enableReactSetStateTracking) ||
          ((u = e.triggerFlowlet) == null
            ? void 0
            : u.enableReactMethodFlowlet);
      }
      if (typeof i.enableInterceptFunctionComponentRender != "boolean") {
        var c;
        i.enableInterceptFunctionComponentRender =
          (c = e.triggerFlowlet) == null ? void 0 : c.enableReactMethodFlowlet;
      }
      return (
        (e.enableReactComponentVisitors ||
          i.enableInterceptClassComponentConstructor ||
          i.enableInterceptClassComponentMethods ||
          i.enableInterceptDomElement ||
          i.enableInterceptFunctionComponentRender) &&
          (g || (g = o("hyperionReact"))).init(e.react),
        e.sessionFlowID && mt(babelHelpers.extends({}, a, e.sessionFlowID)),
        e.elementText && Ne(e.elementText),
        e.flowletPublisher &&
          Qt(babelHelpers.extends({}, a, e.flowletPublisher)),
        e.surfaceMutationPublisher &&
          on(babelHelpers.extends({}, a, e.surfaceMutationPublisher)),
        e.surfaceVisibilityPublisher &&
          cn(babelHelpers.extends({}, a, e.surfaceVisibilityPublisher)),
        e.uiEventPublisher &&
          (zt(babelHelpers.extends({}, a, e.uiEventPublisher)),
          Xt(babelHelpers.extends({}, a, e.uiEventPublisher)),
          Kt(babelHelpers.extends({}, a, e.uiEventPublisher))),
        e.heartbeat && rt(babelHelpers.extends({}, a, e.heartbeat)),
        e.network && rn(babelHelpers.extends({}, a, e.network)),
        e.domSnapshotPublisher &&
          jt(babelHelpers.extends({}, a, e.domSnapshotPublisher)),
        Dt(babelHelpers.extends({}, a, e.surface)),
        ln({ react: e.react }),
        !0
      );
    }
    function fn(e) {
      return Rt.isSet()
        ? !1
        : ((g || (g = o("hyperionReact"))).ReactModule.isSet() ||
            (g || (g = o("hyperionReact"))).ReactModule.set(
              e.react.ReactModule,
            ),
          Dt(e),
          !0);
    }
    function gn() {
      return pn.get();
    }
    var hn = Object.freeze({
      __proto__: null,
      getInitOptions: gn,
      init: _n,
      initSurfaces: fn,
    });
    ((l.ALCustomEvent = W),
      (l.ALElementInfo = Y),
      (l.ALEventExtension = ee),
      (l.ALEventIndex = M),
      (l.ALFlowlet = A),
      (l.ALFlowletManager = F),
      (l.ALFlowletManagerInstance = O),
      (l.ALHeartbeatType = ze),
      (l.ALInteractableDOMElement = Ge),
      (l.ALSurfaceChannel = Rt),
      (l.ALSurfaceData = yt),
      (l.ALSurfaceUtils = de),
      (l.AutoLogging = hn),
      (l.SURFACE_SEPARATOR = re),
      (l.Surface = Tt),
      (l.getCurrentUIEventData = Gt),
      (l.getOrSetAutoLoggingID = ct),
      (l.getSessionFlowID = pt),
      (l.useALSurfaceContext = St));
  },
  98,
);
