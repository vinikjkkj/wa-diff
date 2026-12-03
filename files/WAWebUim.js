__d(
  "WAWebUim",
  [
    "$InternalEnum",
    "Keys",
    "WALogger",
    "WAWebABProps",
    "WAWebUimUtils",
    "compactMap",
    "gkx",
    "maxBy",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = n("$InternalEnum").Mirrored([
        "ACTIVE",
        "PASSIVE",
        "INACTIVE",
        "DEAD",
      ]),
      m = n("$InternalEnum").Mirrored(["LIFECYCLE", "UIM_INTERACTION"]),
      p = (function () {
        function e() {
          this.verbose = !r("gkx")("26258");
        }
        var t = e.prototype;
        return (
          (t.setTop = function (t) {
            var e;
            (t && (t.lastActive = Date.now()),
              t &&
                this.$1 !== t &&
                t.getState() !== d.INACTIVE &&
                t.getState() !== d.DEAD &&
                t.shouldRequestFocus &&
                t.requestFocus(),
              t && (t.shouldRequestFocus = !0),
              (e = this.$1) != null &&
                e.popable &&
                window.removeEventListener("wheel", _, { capture: !0 }),
              t != null &&
                t.popable &&
                window.addEventListener("wheel", _, { capture: !0 }),
              (this.$1 = t));
          }),
          (t.getTop = function () {
            return this.$1;
          }),
          (t.refocusTopUie = function () {
            var e = this;
            self.setTimeout(function () {
              e.$1 != null &&
                document.activeElement === document.body &&
                e.$1.requestFocus();
            }, 0);
          }),
          e
        );
      })();
    function _(e) {
      var t,
        n = (t = f.Manager.getTop()) == null ? void 0 : t.getNode();
      (o("WAWebUimUtils").isCrossWindowHTMLElement(e.target) ||
        e.target instanceof HTMLElement) &&
        n &&
        !n.contains(e.target) &&
        (e.preventDefault(), e.stopPropagation());
    }
    var f = (function () {
      function t(n, r) {
        if (
          ((this.shouldRequestFocus = !0),
          (this.dismissEvent = null),
          (this.parent = r || this),
          !r)
        ) {
          var a;
          (t.Manager.root &&
            ((a = t.Manager.root) == null ? void 0 : a.displayName) !==
              n.displayName &&
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[uim] multiple roots: existing=",
                    " new=",
                    "",
                  ])),
                t.Manager.root.displayName,
                n.displayName,
              )
              .sendLogs("multiple-uim-roots", { sampling: 0.01 }),
            (t.Manager.root = this));
        }
        ((this.displayName = n.displayName),
          (this.popable = n.popable),
          (this.escapable = n.escapable),
          (this.requestFocus = n.requestFocus),
          (this.$2 = n.requestDismiss),
          (this.getNode = n.getNode),
          (this.dismissOnWindowResize = n.dismissOnWindowResize),
          (this.restrictEscapeToOwnerDocument =
            n.restrictEscapeToOwnerDocument === !0 ||
            (r == null ? void 0 : r.restrictEscapeToOwnerDocument) === !0),
          (this.children = []),
          this.setState(n.uimState));
      }
      var n = t.prototype;
      return (
        (n.getState = function () {
          return this.$1;
        }),
        (n.setState = function (n) {
          switch (n) {
            case d.ACTIVE:
              ((this.lastActive = Date.now()), t.Manager.setTop(this));
              break;
            case d.PASSIVE:
              ((this.lastActive = Date.now()),
                this.$1 !== d.ACTIVE &&
                  t.Manager.setTop(t.findMostRecentlyActiveFocusable()));
              break;
            case d.INACTIVE:
              this.$1 &&
                this.$1 !== n &&
                t.Manager.setTop(t.findMostRecentlyActiveFocusable());
              break;
            case d.DEAD:
              break;
          }
          this.$1 = n;
        }),
        (n.activate = function () {
          this.setState(this.$1);
        }),
        (n.register = function () {
          (this.parent !== this && this.parent.children.push(this), t.pprint());
        }),
        (n.pop = function (n, r) {
          if (
            (n === void 0 && (n = m.UIM_INTERACTION),
            r === void 0 && (r = !0),
            this.getState() === d.DEAD)
          ) {
            if (
              o("WAWebABProps").getABPropConfigValue(
                "web_detached_dom_unmount_cleanup",
              )
            ) {
              var e = this.parent.children.indexOf(this);
              e !== -1 && this.parent.children.splice(e, 1);
            }
            return;
          }
          this.$3(this.children, n);
          var a = this.parent.children.indexOf(this);
          (a !== -1 && this.parent.children.splice(a, 1),
            t.Manager.root === this && (t.Manager.root = void 0));
          var i = t.findMostRecentlyActiveFocusable(this);
          (i && (i.shouldRequestFocus = r), t.Manager.setTop(i), t.pprint());
        }),
        (n.requestDismiss = function (t, n) {
          (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[uim] request dismiss: ",
                "",
              ])),
            this.displayName,
          ),
            (this.dismissEvent = n),
            this.$2(t, n));
        }),
        (n.$3 = function (t, n) {
          var e = this;
          t.forEach(function (t) {
            (t.setState(d.DEAD), t.requestDismiss(n), e.$3(t.children, n));
          });
        }),
        (t.findMostRecentlyActiveFocusable = function (n) {
          var e = t.Manager.root;
          if (e)
            return g({
              excludingNode: n,
              node: e,
              stateFilter: function (t) {
                var e = t.getState();
                return e === d.ACTIVE || e === d.PASSIVE;
              },
            });
        }),
        (t.findMostRecentlyActiveDismissable = function (n) {
          var e = t.Manager.root;
          if (e) {
            var r = function (t) {
              return function (e) {
                return e.getState() === t && x(e, n);
              };
            };
            return (
              g({ excludingNode: null, node: e, stateFilter: r(d.ACTIVE) }) ||
              g({ excludingNode: null, node: e, stateFilter: r(d.PASSIVE) })
            );
          }
        }),
        (t.pprint = function (n) {
          if (!(n !== !0 && t.Manager.verbose !== !0)) {
            var e = t.Manager.root;
            e &&
              o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose(["[uim] ", ""])),
                E(e, []),
              );
          }
        }),
        t
      );
    })();
    ((f.State = d), (f.Manager = new p()));
    function g(e) {
      var t = e.excludingNode,
        n = e.node,
        o = e.stateFilter,
        a = n.children.filter(function (e) {
          return e !== t;
        }),
        i = r("compactMap")(a, function (e) {
          return g({ excludingNode: t, node: e, stateFilter: o });
        });
      i.push(n);
      var l = i.filter(o);
      return r("maxBy")(l, function (e) {
        return e.lastActive;
      });
    }
    var h = "\u25B6",
      y = "\u2502",
      C = "\u2514\u2500\u2500",
      b = "\u2514\u2500\u252C",
      v = "\u251C\u2500\u2500",
      S = "\u251C\u2500\u252C";
    function R(e) {
      switch (e) {
        case d.ACTIVE:
          return "A";
        case d.PASSIVE:
          return "P";
        case d.INACTIVE:
          return "I";
        case d.DEAD:
          return "D";
      }
    }
    function L(e) {
      var t = e.ancestors,
        n = e.hasChild,
        r = e.hasSibling,
        o = e.node,
        a;
      (r === !0 && n
        ? (a = S)
        : r === !0 && !n
          ? (a = v)
          : r !== !0 && n
            ? (a = b)
            : (a = C),
        o === f.Manager.root && (a = h));
      var i = o.displayName;
      o === f.Manager.getTop() && (i = i + " \u2B25");
      var l = "(" + R(o.getState()) + ")" + (n ? "\n" : "");
      return "" + t.join("") + a + " " + i + " " + l;
    }
    function E(e, t, n) {
      var r = L({
        ancestors: t,
        hasChild: !!e.children.length,
        hasSibling: n,
        node: e,
      });
      return (
        r +
        e.children
          .map(function (r, o) {
            var a = n,
              i = o < e.children.length - 1,
              l = a === !0 ? t.concat([y + " "]) : t.concat(["  "]);
            return E(r, l, i);
          })
          .join("\n")
      );
    }
    var k = !1;
    function I() {
      return k;
    }
    function T(e) {
      e === void 0 && (e = window);
      var t = new WeakSet(),
        n = null,
        a = function () {
          return P(e.document);
        },
        i = function () {
          return f.findMostRecentlyActiveDismissable(e.document);
        },
        l = function (t) {
          var e = f.Manager.getTop(),
            n =
              (e == null ? void 0 : e.getState()) === d.ACTIVE &&
              (!t || (e == null ? void 0 : e.popable) === !0)
                ? e
                : f.findMostRecentlyActiveDismissable();
          if ((n == null ? void 0 : n.restrictEscapeToOwnerDocument) !== !0)
            return n;
          var r = a();
          return r != null && (!t || r.popable) ? r : i();
        },
        s = function (t) {
          return D(l(!0), t);
        },
        u = function (n) {
          if (n.keyCode === r("Keys").ESC) {
            var t = M(e.document);
            t &&
              (t.escapable
                ? (n.stopPropagation(),
                  n.preventDefault(),
                  t.requestDismiss(m.UIM_INTERACTION, n))
                : o("WALogger").LOG(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[uim] non-escapable item cannot be dismissed: ",
                        "",
                      ])),
                    t.displayName,
                  ));
          }
        };
      e.addEventListener("keydown", u, { capture: !0 });
      var p = function () {
        if (!r("gkx")("26256")) {
          var e = l(!1);
          e != null &&
            e.dismissOnWindowResize &&
            e != null &&
            e.escapable &&
            !t.has(e) &&
            (e.requestDismiss(m.UIM_INTERACTION), t.add(e));
        }
      };
      e.addEventListener("resize", p);
      var _ = function (t) {
        if (
          ((k = t.metaKey || t.ctrlKey),
          (n = null),
          !(!t.screenX || !t.screenY))
        ) {
          var e = s(t);
          e && t.button === 2 ? e.requestDismiss(m.UIM_INTERACTION) : (n = e);
        }
      };
      e.addEventListener("mousedown", _, { capture: !0 });
      var g = function (t) {
        if (!t.screenX || !t.screenY) {
          n = null;
          return;
        }
        var e = s(t);
        (e &&
          e === n &&
          self.setTimeout(function () {
            return e.requestDismiss(m.UIM_INTERACTION, t);
          }, 0),
          (n = null));
      };
      return (
        e.addEventListener("mouseup", g, { capture: !0 }),
        function () {
          (e.removeEventListener("keydown", u, { capture: !0 }),
            e.removeEventListener("resize", p),
            e.removeEventListener("mousedown", _, { capture: !0 }),
            e.removeEventListener("mouseup", g, { capture: !0 }));
        }
      );
    }
    function D(e, t) {
      if (!e || !e.popable) return null;
      var n = e.getNode();
      return n &&
        (o("WAWebUimUtils").isTargetAnElementNode(t.target) ||
          t.target instanceof Node) &&
        n.contains(t.target)
        ? null
        : e;
    }
    function x(e, t) {
      return t == null || $(e, t);
    }
    function $(e, t) {
      var n = e.getNode();
      return n != null
        ? n.ownerDocument === t
        : e.parent === e
          ? t === document
          : $(e.parent, t);
    }
    function P(e) {
      var t = f.Manager.getTop();
      return t != null && t.getState() === d.ACTIVE && $(t, e) ? t : null;
    }
    function N(e) {
      var t = P(e);
      return t == null ? f.findMostRecentlyActiveDismissable(e) : w(t, e);
    }
    function M(e) {
      var t = N(e);
      if (t != null || e === document) return t;
      var n = N(document);
      return (n == null ? void 0 : n.restrictEscapeToOwnerDocument) === !0
        ? null
        : n;
    }
    function w(e, t) {
      var n;
      for (var r of e.children) if (((n = w(r, t)), n)) return n;
      return e.getState() === d.ACTIVE && $(e, t) ? e : null;
    }
    ((l.UIMState = d),
      (l.DismissReason = m),
      (l.UIM = f),
      (l.isCmdPressed = I),
      (l.setupUimListeners = T));
  },
  98,
);
