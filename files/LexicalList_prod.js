__d(
  "LexicalList.prod",
  [
    "Lexical",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionSignals",
    "LexicalHtml",
    "LexicalUtils",
  ],
  function $module_LexicalList_prod(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _require_Lexical;
    var _require_LexicalHtml;
    function o(e) {
      for (
        var _len = arguments.length,
          t = new Array(_len > 1 ? _len - 1 : 0),
          _key = 1;
        _key < _len;
        _key++
      ) {
        t[_key - 1] = arguments[_key];
      }
      throw function (e) {
        var n = new URL("https://lexical.dev/docs/error"),
          r = new URLSearchParams();
        r.append("code", e);
        for (
          var _len2 = arguments.length,
            t = new Array(_len2 > 1 ? _len2 - 1 : 0),
            _key2 = 1;
          _key2 < _len2;
          _key2++
        ) {
          t[_key2 - 1] = arguments[_key2];
        }
        for (var _e2 of t) r.append("v", _e2);
        return (
          (n.search = r.toString()),
          new Error(
            "Minified Lexical error #" +
              e +
              "; visit " +
              n.toString() +
              " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
          )
        );
      }.apply(void 0, [e].concat(Array.from(t)));
    }
    function s(e) {
      var t = 1,
        n = e.getParent();
      for (; null != n; ) {
        if (le(n)) {
          var _e3 = n.getParent();
          if (J(_e3)) {
            (t++, (n = _e3.getParent()));
            continue;
          }
          o(40);
        }
        return t;
      }
      return t;
    }
    function l(e) {
      var t = e.getParent();
      J(t) || o(40);
      var n = t,
        r = t;
      for (; null !== r; ) ((r = r.getParent()), J(r) && (n = r));
      return n;
    }
    function a(e) {
      var t = [];
      var n = e.getChildren().filter(le);
      for (var _e4 = 0; _e4 < n.length; _e4++) {
        var _r = n[_e4],
          _i = _r.getFirstChild();
        J(_i) ? (t = t.concat(a(_i))) : t.push(_r);
      }
      return t;
    }
    function c(e) {
      return le(e) && J(e.getFirstChild());
    }
    function u(e, t) {
      return t.getValue();
    }
    function d(e, t) {
      return null !== g(e)
        ? 0 === t.length || (1 === t.length && e.is(t[0]))
        : le(e) &&
            (0 === t.length ||
              (1 === t.length && e.is(t[0]) && 0 === e.getChildrenSize()));
    }
    function g(e) {
      if (!he(e) || !e.isEmpty()) return null;
      var t = e.getParentOrThrow();
      return ue(t) && 1 === t.getChildrenSize() ? t : null;
    }
    function f(e, n) {
      return J(e) ? require("Lexical").$copyNode(e).setListType(n) : G(n);
    }
    function h(e) {
      if ("check" !== e.getListType())
        for (var _t of e.getChildren())
          le(_t) && void 0 !== ie(_t) && se(_t, void 0);
    }
    function p(e) {
      var n = require("Lexical").$getSelection();
      if (null !== n) {
        var _r2 = n.getNodes();
        if (require("Lexical").$isRangeSelection(n)) {
          var _n$getStartEndPoints = n.getStartEndPoints(),
            _i2 = _n$getStartEndPoints[0],
            _o = _i2.getNode(),
            _s = _o.getParent();
          if (require("Lexical").$isBlockContainer(_o)) {
            var _e5 = _o.getFirstChild();
            if (_e5) _r2 = _e5.selectStart().getNodes();
            else {
              var _e6 = require("Lexical").$createParagraphNode();
              (_o.append(_e6), (_r2 = _e6.select().getNodes()));
            }
          } else if (d(_o, _r2)) {
            var _n = g(_o);
            if (null !== _n) {
              var _r3 = _n.getParentOrThrow();
              if (null === require("Lexical").$getSlotHost(_r3)) {
                var _t2 = f(_r3, e);
                (y(_t2, _r3.getChildren()), h(_t2), _r3.replace(_t2));
              }
              return;
            }
            if (require("Lexical").$isBlockContainer(_s)) {
              var _n2 = G(e);
              _o.replace(_n2);
              var _r4 = re();
              (require("Lexical").$isElementNode(_o) &&
                (_r4.setFormat(_o.getFormatType()),
                _r4.setIndent(_o.getIndent())),
                _n2.append(_r4));
            } else if (le(_o)) {
              var _n3 = _o.getParentOrThrow();
              if (null === require("Lexical").$getSlotHost(_n3)) {
                var _t3 = f(_n3, e);
                (y(_t3, _n3.getChildren()), h(_t3), _n3.replace(_t3));
              }
            }
            return;
          }
        }
        var _i3 = new Set(),
          _o2 = (function (e) {
            var n = new Map();
            if (
              !require("Lexical").INTERNAL_isNodeStructureEnforced(
                require("Lexical").$getEditor(),
              )
            )
              return n;
            for (var _r5 of e) {
              var _e7 = _r5;
              for (
                ;
                null !== _e7 &&
                !require("Lexical").$isBlockContainer(_e7.getParent());
              )
                _e7 = _e7.getParent();
              !require("Lexical").$isElementNode(_e7) ||
                require("Lexical").$isBlockContainer(_e7) ||
                n.has(_e7.getKey()) ||
                n.set(_e7.getKey(), !_e7.getChildren().every(_));
            }
            return n;
          })(_r2);
        for (var _n4 = 0; _n4 < _r2.length; _n4++) {
          var _s2 = _r2[_n4];
          if (m(_s2)) {
            var _n5 = _s2.getParentOrThrow().getParentOrThrow(),
              _r6 = _n5.getKey();
            if (
              J(_n5) &&
              !_i3.has(_r6) &&
              null === require("Lexical").$getSlotHost(_n5)
            ) {
              var _t4 = f(_n5, e);
              (y(_t4, _n5.getChildren()),
                h(_t4),
                _n5.replace(_t4),
                _i3.add(_r6));
            }
            continue;
          }
          if (
            require("Lexical").$isElementNode(_s2) &&
            _s2.isEmpty() &&
            !le(_s2) &&
            !require("Lexical").$isBlockContainer(_s2) &&
            null === require("Lexical").$getSlotHost(_s2) &&
            !_i3.has(_s2.getKey())
          ) {
            S(_s2, e);
            continue;
          }
          var _l = require("Lexical").$isLeafNode(_s2)
            ? _s2.getParent()
            : le(_s2) && _s2.isEmpty()
              ? _s2
              : null;
          for (; null != _l && !require("Lexical").$isBlockContainer(_l); ) {
            var _n6 = _l.getKey();
            if (J(_l)) {
              if (
                !_i3.has(_n6) &&
                null === require("Lexical").$getSlotHost(_l)
              ) {
                var _t5 = f(_l, e);
                (y(_t5, _l.getChildren()),
                  h(_t5),
                  _l.replace(_t5),
                  _i3.add(_n6));
              }
              break;
            }
            {
              var _n7 = _l.getParent();
              if (m(_l) && null !== _n7) {
                _l = _n7.getParent();
                continue;
              }
              if (require("Lexical").$isBlockContainer(_n7)) {
                var _t6 = N(_l, _s2, _o2);
                null === _t6 ||
                  _i3.has(_t6.getKey()) ||
                  (_i3.add(_t6.getKey()), S(_t6, e));
                break;
              }
              _l = _n7;
            }
          }
        }
      }
    }
    function m(e) {
      return require("Lexical").$isElementNode(e) && !J(e) && ue(e.getParent());
    }
    function _(e) {
      return (
        require("Lexical").INTERNAL_isInlineContent(e) ||
        J(e) ||
        (require("Lexical").$isParagraphNode(e) && !e.isShadowRoot())
      );
    }
    function N(e, n, r) {
      if (
        !require("Lexical").INTERNAL_isNodeStructureEnforced(
          require("Lexical").$getEditor(),
        )
      )
        return e;
      var i = r.get(e.getKey());
      if (
        (void 0 === i &&
          ((i = !e.getChildren().every(_)), r.set(e.getKey(), i)),
        !i)
      )
        return e;
      var o = require("Lexical").$findMatchingParent(n, function (e) {
        return (
          require("Lexical").INTERNAL_$isBlock(e) &&
          !require("Lexical").INTERNAL_isInlineContent(e)
        );
      });
      return require("Lexical").$isElementNode(o) ? o : null;
    }
    function y(e, t) {
      e.splice(e.getChildrenSize(), 0, t);
    }
    function S(e, n) {
      if (J(e)) return e;
      var r = e.getPreviousSibling(),
        i = e.getNextSibling(),
        o = re(),
        s =
          ue(o) && require("Lexical").$isParagraphNode(e) && !e.isShadowRoot();
      var l;
      if ((s || y(o, e.getChildren()), J(r) && n === r.getListType()))
        (r.append(o),
          J(i) && n === i.getListType() && (y(r, i.getChildren()), i.remove()),
          (l = r));
      else if (J(i) && n === i.getListType())
        (i.getFirstChildOrThrow().insertBefore(o), (l = i));
      else {
        var _t7 = G(n);
        (_t7.append(o), s ? e.insertBefore(_t7) : e.replace(_t7), (l = _t7));
      }
      (o.setFormat(e.getFormatType()), o.setIndent(e.getIndent()));
      var a = require("Lexical").$getSelection();
      return (
        require("Lexical").$isRangeSelection(a) &&
          (l.getKey() === a.anchor.key &&
            a.anchor.set(o.getKey(), a.anchor.offset, "element"),
          l.getKey() === a.focus.key &&
            a.focus.set(o.getKey(), a.focus.offset, "element")),
        s ? o.append(e) : e.remove(),
        l
      );
    }
    function C(e, t) {
      T(e, t, !1);
    }
    function T(e, t, n) {
      $(e.getLastChild(), t.getFirstChild(), n);
      var r = t.getChildren();
      (r.length > 0 && e.append.apply(e, Array.from(r)), t.remove());
    }
    function $(e, n, r) {
      if (r === void 0) {
        r = !1;
      }
      if (
        e &&
        n &&
        c(e) &&
        c(n) &&
        (!r || (1 === e.getChildrenSize() && 1 === n.getChildrenSize())) &&
        e.getFirstChild().getListType() === n.getFirstChild().getListType()
      ) {
        if ((T(e.getFirstChild(), n.getFirstChild(), r), !r))
          return void n.remove();
        require("Lexical").ElementNode.prototype.remove.call(n);
      }
    }
    function x() {
      var n = require("Lexical").$getSelection();
      if (require("Lexical").$isRangeSelection(n)) {
        var _r7 = new Set(),
          _i4 = n.getNodes(),
          _o3 = n.anchor.getNode();
        if (d(_o3, _i4)) _r7.add(l(g(_o3) || _o3));
        else
          for (var _n8 = 0; _n8 < _i4.length; _n8++) {
            var _o4 = _i4[_n8];
            if (require("Lexical").$isLeafNode(_o4)) {
              var _t8 = require("LexicalUtils").$getNearestNodeOfType(_o4, _Q2);
              null != _t8 && _r7.add(l(_t8));
            }
          }
        for (var _e8 of _r7) {
          if (null !== require("Lexical").$getSlotHost(_e8)) continue;
          var _r8 = _e8;
          var _i5 = a(_e8);
          for (var _e9 of _i5) {
            if (ue(_e9)) {
              _r8 = v(_e9, _r8, n);
              continue;
            }
            var _i6 = require("Lexical")
              .$createParagraphNode()
              .setTextStyle(n.style)
              .setTextFormat(n.format);
            (_i6
              .setFormat(_e9.getFormatType())
              .setIndent(_e9.getIndent())
              .setDirection(_e9.getDirection())
              .setStyle(_e9.getStyle()),
              y(_i6, _e9.getChildren()),
              _r8.insertAfter(_i6),
              (_r8 = _i6),
              _e9.__key === n.anchor.key &&
                require("Lexical").$setPointFromCaret(
                  n.anchor,
                  require("Lexical").$normalizeCaret(
                    require("Lexical").$getChildCaretAtIndex(
                      _i6,
                      n.anchor.offset,
                      "next",
                    ),
                  ),
                ),
              _e9.__key === n.focus.key &&
                require("Lexical").$setPointFromCaret(
                  n.focus,
                  require("Lexical").$normalizeCaret(
                    require("Lexical").$getChildCaretAtIndex(
                      _i6,
                      n.focus.offset,
                      "next",
                    ),
                  ),
                ),
              _e9.remove());
          }
          _e8.remove();
        }
      }
    }
    function v(e, n, r) {
      require("Lexical").INTERNAL_$ensureHead(e);
      var i = e.getChildren(),
        o = fe(e),
        s = n.getParentOrThrow();
      null !== o &&
        (o
          .setFormat(e.getFormatType())
          .setIndent(e.getIndent())
          .setDirection(e.getDirection())
          .setStyle(e.getStyle()),
        o.isEmpty() && o.setTextStyle(r.style).setTextFormat(r.format));
      var l = n;
      for (var _e0 of i) (l.insertAfter(_e0, !1), (l = _e0));
      for (var _t9 of [r.anchor, r.focus])
        if (_t9.key === e.getKey()) {
          var _e1 = _t9.offset > 0 ? i[_t9.offset - 1] : null;
          if (null == _e1) null !== o && _t9.set(o.getKey(), 0, "element");
          else {
            var _n9 = _e1.getIndexWithinParent() + 1;
            _t9.set(s.getKey(), _n9, "element");
          }
        }
      return (
        null !== o && require("Lexical").INTERNAL_$moveNodeState(e, o),
        e.remove(),
        l
      );
    }
    function L(e) {
      var t = "check" !== e.getListType();
      var n = e.getStart();
      for (var _r9 of e.getChildren())
        le(_r9) &&
          (_r9.getValue() !== n && _r9.setValue(n),
          t && null != _r9.getLatest().__checked && _r9.setChecked(void 0),
          J(_r9.getFirstChild()) || n++);
    }
    function E(e) {
      var n = new Set();
      if (c(e) || n.has(e.getKey())) return;
      var r = e.getParent(),
        i = e.getNextSibling(),
        o = e.getPreviousSibling();
      if (c(i) && c(o)) {
        var _t0 = o.getFirstChild();
        if (J(_t0)) {
          _t0.append(e);
          var _r0 = i.getFirstChild();
          J(_r0) &&
            _t0.getListType() === _r0.getListType() &&
            (y(_t0, _r0.getChildren()), i.remove(), n.add(i.getKey()));
        }
      } else if (c(i)) {
        var _t1 = i.getFirstChild();
        if (J(_t1)) {
          var _n0 = _t1.getFirstChild();
          null !== _n0 && _n0.insertBefore(e);
        }
      } else if (c(o)) {
        var _t10 = o.getFirstChild();
        J(_t10) && _t10.append(e);
      } else if (J(r)) {
        var _n1 = require("Lexical").$copyNode(e),
          _s3 = require("Lexical").$copyNode(r);
        (_n1.append(_s3),
          _s3.append(e),
          o ? o.insertAfter(_n1) : i ? i.insertBefore(_n1) : r.append(_n1));
      }
    }
    function b(e) {
      if (c(e)) return;
      var n = e.getParent(),
        r = n ? n.getParent() : void 0;
      if (J(r ? r.getParent() : void 0) && le(r) && J(n)) {
        if (
          r.getChildrenSize() > 1 &&
          (1 === n.getChildrenSize() ||
            (!e.is(n.getFirstChild()) && !e.is(n.getLastChild())))
        )
          return void (function (e, n, r) {
            var i = e.getNextSiblings(),
              o = n.getNextSiblings();
            r.insertAfter(e);
            var s = e;
            if (i.length > 0) {
              var _r1 = require("Lexical").$copyNode(e),
                _o5 = require("Lexical").$copyNode(n);
              (_r1.append(_o5), y(_o5, i), s.insertAfter(_r1), (s = _r1));
            }
            if (o.length > 0) {
              var _e10 = require("Lexical").$copyNode(r);
              (s.insertAfter(_e10), y(_e10, o));
            }
            (n.isEmpty() && n.remove(), r.isEmpty() && r.remove());
          })(e, n, r);
        var _i7 = n ? n.getFirstChild() : void 0,
          _o6 = n ? n.getLastChild() : void 0;
        if (e.is(_i7)) (r.insertBefore(e), n.isEmpty() && r.remove());
        else if (e.is(_o6)) (r.insertAfter(e), n.isEmpty() && r.remove());
        else {
          var _require_Lexical;
          var _i8 = (_require_Lexical = require("Lexical")).$copyNode(e),
            _o7 = _require_Lexical.$copyNode(n);
          (_i8.append(_o7),
            e.getPreviousSiblings().forEach(function (e) {
              return _o7.append(e);
            }));
          var _s4 = _require_Lexical.$copyNode(e),
            _l2 = _require_Lexical.$copyNode(n);
          (_s4.append(_l2),
            y(_l2, e.getNextSiblings()),
            r.insertBefore(_i8),
            r.insertAfter(_s4),
            r.replace(e));
        }
      }
    }
    function A(e) {
      if (e === void 0) {
        e = !1;
      }
      var n = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(n) || !n.isCollapsed())
        return !1;
      var r = n.anchor.getNode();
      var i = null;
      var s = require("Lexical").$findMatchingParent(r, ue);
      if (null !== s) {
        if (
          !(function (e) {
            var n = e.getFirstChild();
            return (
              null === n ||
              (require("Lexical").$isParagraphNode(n) &&
                null === n.getNextSibling() &&
                n.getChildren().every(function (e) {
                  return (
                    require("Lexical").$isTextNode(e) &&
                    "" === e.getTextContent().trim()
                  );
                }))
            );
          })(s)
        )
          return (function (e, n) {
            var r = (function (e, t) {
              var n = t;
              for (; null !== n; ) {
                var _t11 = n.getParent();
                if (null !== _t11 && _t11.is(e)) return n;
                n = _t11;
              }
              return null;
            })(e, n.anchor.getNode());
            if (null === r || r.is(e.getFirstChild()))
              return !(
                (null === r && !n.anchor.getNode().is(e)) ||
                (me(e, n), 0)
              );
            if (
              require("Lexical").$isParagraphNode(r) &&
              r.isEmpty() &&
              null === r.getNextSibling()
            ) {
              var _i9 = require("Lexical").$copyNode(e);
              return (
                e.insertAfter(_i9),
                r.remove(),
                _i9
                  .append(
                    require("Lexical")
                      .$createParagraphNode()
                      .setTextFormat(n.format)
                      .setTextStyle(n.style),
                  )
                  .selectStart(),
                !0
              );
            }
            return !1;
          })(s, n);
        i = s;
      } else if (le(r) && 0 === r.getChildrenSize()) i = r;
      else if (require("Lexical").$isTextNode(r)) {
        var _e11 = r.getParent();
        le(_e11) &&
          _e11.getChildren().every(function (e) {
            return (
              require("Lexical").$isTextNode(e) &&
              "" === e.getTextContent().trim()
            );
          }) &&
          (i = _e11);
      }
      if (null === i) return !1;
      var a = l(i),
        c = i.getParent();
      J(c) || o(40);
      var d = c.getParent();
      var g;
      if (le(d)) ((g = require("Lexical").$copyNode(d)), d.insertAfter(g));
      else {
        if (!require("Lexical").$isBlockContainer(d)) return !1;
        ((g = require("Lexical").$createParagraphNode()), a.insertAfter(g));
      }
      (g.setTextStyle(n.style).setTextFormat(n.format),
        (
          (ue(g)
            ? g
                .append(
                  require("Lexical")
                    .$createParagraphNode()
                    .setTextStyle(n.style)
                    .setTextFormat(n.format),
                )
                .getFirstChild()
            : null) || g
        ).selectStart());
      var f = i.getNextSiblings();
      if (f.length > 0) {
        var _n10 = e ? u(0, i) : 1,
          _r10 = require("Lexical").$copyNode(c).setStart(_n10);
        if (le(g)) {
          var _e12 = require("Lexical").$copyNode(g);
          (_e12.append(_r10), g.insertAfter(_e12));
        } else g.insertAfter(_r10);
        _r10.append.apply(_r10, Array.from(f));
      }
      return (
        (function (e) {
          var t = e;
          for (
            ;
            null == t.getNextSibling() && null == t.getPreviousSibling();
          ) {
            var _e13 = t.getParent();
            if (null == _e13 || (!le(_e13) && !J(_e13))) break;
            t = _e13;
          }
          t.remove();
        })(i),
        !0
      );
    }
    var P = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
    function k(e, t) {
      if ("number" == typeof e) return Number.isFinite(e) ? e : t;
      if ("string" != typeof e || !P.test(e)) return t;
      var n = Number(e);
      return Number.isFinite(n) ? n : t;
    }
    function O(e, t) {
      ((e.__listType = t.__listType),
        (e.__start = t.__start),
        (e.__tag = t.__tag));
    }
    var I = function I(e) {
      var _require_Lexical;
      var n = (_require_Lexical = require("Lexical")).getterTableOf(
          e,
          "format",
        ),
        r = _require_Lexical.setterTableOf(e, "format"),
        i = _require_Lexical.setterDefaultOf(e, "format"),
        o = _require_Lexical.aliasTableOf(e, "listType", 0);
      return {
        exportJSON: function exportJSON(e) {
          var t = e.__textFormat,
            r = e.__textStyle,
            i = (0 !== t || "" !== r) && e.shouldSerializeTextStyles();
          return {
            children: [],
            listType: e.__listType,
            start: e.__start,
            tag: e.__tag,
            direction: e.__dir,
            format: n[e.__format],
            indent: e.__indent,
            textFormat: 0 !== t && i ? t : void 0,
            textStyle: "" !== r && i ? r : void 0,
            type: e.__type,
            version: 1,
          };
        },
        exportCompactJSON: function exportCompactJSON(e) {
          var t = e.__textFormat,
            r = e.__textStyle,
            i = (0 !== t || "" !== r) && e.shouldSerializeTextStyles(),
            o = { type: e.__type, children: [] },
            s = e.__listType;
          void 0 !== s && "number" !== s && (o.listType = s);
          var l = e.__start;
          void 0 !== l && 1 !== l && (o.start = l);
          var a = e.__dir;
          null != a && (o.direction = a);
          var c = n[e.__format];
          void 0 !== c && "" !== c && (o.format = c);
          var u = e.__indent;
          return (
            void 0 !== u && 0 !== u && (o.indent = u),
            void 0 !== t && 0 !== t && i && (o.textFormat = t),
            void 0 !== r && "" !== r && i && (o.textStyle = r),
            o
          );
        },
        updateFromJSON: function updateFromJSON(e, t) {
          var n = t.direction;
          e.__dir = null === n || "ltr" === n || "rtl" === n ? n : null;
          var s = t.format;
          ((e.__format = "string" == typeof s && s in r ? r[s] : i),
            (e.__indent = (function (e) {
              var t = k(e, 0);
              return t >= 0 && t <= Infinity && Number.isInteger(t) ? t : 0;
            })(t.indent)),
            (e.__textFormat = k(t.textFormat, 0)));
          var l = t.textStyle;
          e.__textStyle = "string" == typeof l ? l : "";
          var a = t.listType;
          return (
            e.setListType(
              "string" == typeof a && a in o
                ? o[a]
                : "number" === a || "bullet" === a || "check" === a
                  ? a
                  : "number",
            ),
            (e.__start = k(t.start, 1)),
            e
          );
        },
        afterCloneFrom: O,
      };
    };
    function M(e, t) {
      ((e.__checked = t.__checked), (e.__value = t.__value));
    }
    var F = function F(e) {
      var n = require("Lexical").getterTableOf(e, "format"),
        r = require("Lexical").setterTableOf(e, "format"),
        i = require("Lexical").setterDefaultOf(e, "format");
      return {
        exportJSON: function exportJSON(e) {
          var t = e.__textFormat,
            r = e.__textStyle,
            i = (0 !== t || "" !== r) && e.shouldSerializeTextStyles();
          return {
            children: [],
            checked: e.getChecked(),
            indent: e.getIndent(),
            value: e.__value,
            direction: e.__dir,
            format: n[e.__format],
            textFormat: 0 !== t && i ? t : void 0,
            textStyle: "" !== r && i ? r : void 0,
            type: e.__type,
            version: 1,
          };
        },
        exportCompactJSON: function exportCompactJSON(e) {
          var t = e.__textFormat,
            r = e.__textStyle,
            i = (0 !== t || "" !== r) && e.shouldSerializeTextStyles(),
            o = { type: e.__type, children: [] },
            s = e.getChecked();
          void 0 !== s && (o.checked = s);
          var l = e.getIndent();
          void 0 !== l && 0 !== l && (o.indent = l);
          var a = e.__value;
          void 0 !== a && 1 !== a && (o.value = a);
          var c = e.__dir;
          null != c && (o.direction = c);
          var u = n[e.__format];
          return (
            void 0 !== u && "" !== u && (o.format = u),
            void 0 !== t && 0 !== t && i && (o.textFormat = t),
            void 0 !== r && "" !== r && i && (o.textStyle = r),
            o
          );
        },
        updateFromJSON: function updateFromJSON(e, t) {
          var n = t.direction;
          e.__dir = null === n || "ltr" === n || "rtl" === n ? n : null;
          var o = t.format;
          ((e.__format = "string" == typeof o && o in r ? r[o] : i),
            e.setIndent(
              (function (e) {
                var t = k(e, NaN);
                return Number.isFinite(t) && Number.isInteger(t)
                  ? t < 0
                    ? 0
                    : t > 128
                      ? 128
                      : t
                  : 0;
              })(t.indent),
            ),
            (e.__textFormat = k(t.textFormat, 0)));
          var s = t.textStyle;
          e.__textStyle = "string" == typeof s ? s : "";
          var l = t.checked;
          return (
            (e.__checked = void 0 === l ? void 0 : "boolean" == typeof l && l),
            (e.__value = k(t.value, 1)),
            e
          );
        },
        afterCloneFrom: M,
      };
    };
    function R(e) {
      return !require("Lexical").INTERNAL_isInlineContent(e);
    }
    function D(e) {
      return (
        require("Lexical").$isLineBreakNode(e) ||
        (require("Lexical").$isTextNode(e) && "" === e.getTextContent().trim())
      );
    }
    function w(e, n) {
      var r = [];
      var i = [];
      var o = function o() {
        (i.length > 0 &&
          !i.every(D) &&
          r.push(require("Lexical").$createParagraphNode().splice(0, 0, i)),
          (i = []));
      };
      for (var _e14 of n)
        if (_e14 instanceof require("Lexical").ArtificialNode__DO_NOT_USE)
          for (var _t12 of _e14.getChildren()) i.push(_t12);
        else R(_e14) ? (o(), r.push(_e14)) : i.push(_e14);
      o();
      var s = r.length > 0 ? r[0] : null;
      if (require("Lexical").$isParagraphNode(s)) {
        var _t13 = s.getFormatType();
        _t13 && (e.getFormatType() || e.setFormat(_t13), s.setFormat(""));
        var _n11 = s.getDirection();
        (null !== _n11 &&
          (null === e.getDirection() && e.setDirection(_n11),
          s.setDirection(null)),
          0 !== s.getIndent() && s.setIndent(0));
      } else J(s) || r.unshift(require("Lexical").$createParagraphNode());
      return r;
    }
    function B(e, t) {
      return (
        ue(e) ? e.splice(0, 0, w(e, t)) : e.splice(e.getChildrenSize(), 0, t),
        e
      );
    }
    function K(e, t) {
      var n = t.createListItemNode();
      return (
        n.setChecked(e.getChecked()),
        n.setFormat(e.getFormatType()),
        n.setDirection(e.getDirection()),
        n
      );
    }
    function H(e, n) {
      var r = [];
      for (var _i0 of e) {
        if (!le(_i0)) {
          var _e15 = n.createListItemNode();
          r.push(ue(_e15) ? B(_e15, [_i0]) : _e15.append(_i0));
          continue;
        }
        var _e16 = _i0.getChildren();
        if (_e16.length <= 1 || !_e16.some(J)) {
          r.push(_i0);
          continue;
        }
        var _o8 = null;
        _e16.every(J) && r.push(_i0);
        for (var _t14 of _e16)
          J(_t14)
            ? (r.push(n.createListItemNode().append(_t14)), (_o8 = null))
            : null === _o8
              ? (0 !== r.length && r.includes(_i0)
                  ? ((_o8 = K(_i0, n)), _o8.append(_t14))
                  : (_o8 = _i0),
                r.push(_o8))
              : _o8 !== _i0 && _o8.append(_t14);
        for (var _e17 of r)
          _e17 === _i0 ||
            !ue(_e17) ||
            J(_e17.getFirstChild()) ||
            require("Lexical").$isParagraphNode(_e17.getFirstChild()) ||
            _e17.splice(0, 0, [require("Lexical").$createParagraphNode()]);
      }
      return r;
    }
    function W(e) {
      if (!ue(e)) return !1;
      var n = e.getFirstChild();
      if (
        !require("Lexical").$isParagraphNode(n) ||
        !n.isEmpty() ||
        null === n.getNextSibling()
      )
        return !1;
      var r = e.getPreviousSibling();
      if (!le(r) || !c(r)) return !1;
      var i = r.getPreviousSibling();
      return le(i) && !c(i) && i.getChecked() === e.getChecked();
    }
    function z(e) {
      var t = e.getAttribute("aria-checked");
      if (null === t) {
        var _n12 = e.firstElementChild;
        null !== _n12 &&
          "checkbox" === _n12.getAttribute("role") &&
          (t = _n12.getAttribute("aria-checked"));
      }
      return "true" === t || ("false" !== t && void 0);
    }
    var Y = { ol: "number", ul: "bullet" },
      U = (_require_Lexical = require("Lexical")).nodeSchema()({
        listType: _require_Lexical.withAccessors(
          _require_Lexical.aliasedValue(
            _require_Lexical.enumValue(["number", "bullet", "check"]),
            Y,
          ),
          { getter: { field: "__listType" } },
        ),
        start: _require_Lexical.withField(_require_Lexical.numberValue(1), {
          field: "__start",
        }),
        tag: _require_Lexical.withAccessors(
          _require_Lexical.enumValue(["ul", "ol"]),
          { getter: { field: "__tag" }, setter: null },
        ),
      });
    var _V = (function (_t$ElementNode) {
      function V(e, t, n) {
        var _this;
        if (e === void 0) {
          e = "number";
        }
        if (t === void 0) {
          t = 1;
        }
        _this = _t$ElementNode.call(this, n) || this;
        var r = Y[e] || e;
        ((_this.__listType = r),
          (_this.__tag = "number" === r ? "ol" : "ul"),
          (_this.__start = t));
        return _this;
      }
      babelHelpers.inheritsLoose(V, _t$ElementNode);
      var _proto = V.prototype;
      _proto.$config = function $config() {
        return this.config("list", {
          $transform: function $transform(e) {
            if (
              ((function (e) {
                var n = e.constructor,
                  r = e.getNextSibling();
                return (
                  null !== r &&
                  r.constructor === n &&
                  require("Lexical").INTERNAL_isNodeStructureEnforced(
                    require("Lexical").$getEditor(),
                  ) &&
                  require("Lexical").getDeclaredNodeStructure(n).declaredBy
                    .mergeAdjacent === n
                );
              })(e) ||
                (function (e) {
                  var t = e.getNextSibling();
                  J(t) && e.getListType() === t.getListType() && C(e, t);
                })(e),
              L(e),
              "check" === e.getListType())
            )
              for (var _t15 of e.getChildren()) le(_t15) && oe(_t15);
          },
          children: [_Q2],
          extends: require("Lexical").ElementNode,
          generated: I,
          importDOM: require("Lexical").buildImportMap({
            ol: function ol() {
              return { conversion: j, priority: 0 };
            },
            ul: function ul() {
              return { conversion: j, priority: 0 };
            },
          }),
          json: U,
          mergeAdjacent: { by: ["listType"] },
        });
      };
      _proto.getTag = function getTag() {
        return this.getLatest().__tag;
      };
      _proto.setListType = function setListType(e) {
        var t = this.getWritable();
        return (
          (t.__listType = e),
          (t.__tag = "number" === e ? "ol" : "ul"),
          t
        );
      };
      _proto.getListType = function getListType() {
        return this.getLatest().__listType;
      };
      _proto.getStart = function getStart() {
        return this.getLatest().__start;
      };
      _proto.setStart = function setStart(e) {
        var t = this.getWritable();
        return ((t.__start = e), t);
      };
      _proto.createDOM = function createDOM(e, n) {
        var r = this.__tag,
          i = require("Lexical").$getDocument().createElement(r);
        return (
          1 !== this.__start && i.setAttribute("start", String(this.__start)),
          (i.__lexicalListType = this.__listType),
          q(i, e.theme, this),
          i
        );
      };
      _proto.updateDOM = function updateDOM(e, t, n) {
        return (
          e.__tag !== this.__tag ||
          e.__listType !== this.__listType ||
          (q(t, n.theme, this),
          e.__start !== this.__start &&
            t.setAttribute("start", String(this.__start)),
          !1)
        );
      };
      _proto.exportDOM = function exportDOM(e) {
        var n = this.createDOM(e._config, e);
        if (require("Lexical").isHTMLElement(n)) {
          (1 !== this.__start && n.setAttribute("start", String(this.__start)),
            "check" === this.__listType &&
              n.setAttribute("__lexicalListType", "check"));
          var _e18 = this.getDirection();
          _e18 && (n.dir = _e18);
        }
        return { element: n };
      };
      _proto.canBeEmpty = function canBeEmpty() {
        return !1;
      };
      _proto.INTERNAL_$afterStructureMerge =
        function INTERNAL_$afterStructureMerge(e, t) {
          $(e, t, !0);
        };
      _proto.INTERNAL_$afterStructureSplit =
        function INTERNAL_$afterStructureSplit(e, t) {
          if ("number" === this.getListType()) {
            var _n13 = e.getStart();
            for (var _e19 of t) le(_e19) && !J(_e19.getFirstChild()) && _n13++;
            this.setStart(_n13);
          }
        };
      _proto.canIndent = function canIndent() {
        return !1;
      };
      _proto.splice = function splice(e, n, r) {
        var i = r;
        for (var _e20 = 0; _e20 < r.length; _e20++) {
          var _n14 = r[_e20];
          if (!le(_n14)) {
            i === r && (i = [].concat(Array.from(r)));
            var _o9 = this.createListItemNode();
            ((ue(_o9) &&
              require("Lexical").$isParagraphNode(_n14) &&
              !_n14.isShadowRoot()) ||
            !require("Lexical").$isElementNode(_n14) ||
            J(_n14) ||
            _n14.isInline()
              ? _o9.append(_n14)
              : _o9.append.apply(_o9, Array.from(_n14.getChildren())),
              (i[_e20] = _o9));
          }
        }
        return _t$ElementNode.prototype.splice.call(this, e, n, i);
      };
      _proto.extractWithChild = function extractWithChild(e) {
        return le(e);
      };
      _proto.createListItemNode = function createListItemNode() {
        return re();
      };
      return V;
    })(_require_Lexical.ElementNode);
    function q(e, n, r) {
      var i = [],
        o = [],
        l = n.list;
      if (void 0 !== l) {
        var _e21 = l[r.__tag + "Depth"] || [],
          _n15 = s(r) - 1,
          _a = _n15 % _e21.length,
          _c = _e21[_a],
          _u = l[r.__tag];
        var _d;
        var _g = l.nested,
          _f = l.checklist;
        if (
          (void 0 !== _g && _g.list && (_d = _g.list),
          void 0 !== _u && i.push(_u),
          void 0 !== _f && "check" === r.__listType && i.push(_f),
          void 0 !== _c)
        ) {
          i.push.apply(
            i,
            Array.from(require("Lexical").normalizeClassNames(_c)),
          );
          for (var _n16 = 0; _n16 < _e21.length; _n16++)
            _n16 !== _a &&
              o.push.apply(
                o,
                Array.from(require("Lexical").normalizeClassNames(_e21[_n16])),
              );
        }
        if (void 0 !== _d) {
          var _e22 = require("Lexical").normalizeClassNames(_d);
          _n15 > 1
            ? i.push.apply(i, Array.from(_e22))
            : o.push.apply(o, Array.from(_e22));
        }
      }
      (o.length > 0 &&
        require("Lexical").removeClassNamesFromElement.apply(
          require("Lexical"),
          [e].concat(Array.from(o)),
        ),
        i.length > 0 &&
          require("Lexical").addClassNamesToElement.apply(
            require("Lexical"),
            [e].concat(Array.from(i)),
          ));
    }
    function j(e) {
      var n;
      if (
        (function (e) {
          return (
            require("Lexical").isHTMLElement(e) &&
            "ol" === e.nodeName.toLowerCase()
          );
        })(e)
      ) {
        var _t16 = e.start;
        n = G("number", _t16);
      } else
        n = (function (e) {
          if (
            "check" === e.getAttribute("__lexicallisttype") ||
            e.classList.contains("contains-task-list") ||
            "1" === e.getAttribute("data-is-checklist")
          )
            return !0;
          for (var _n17 of e.childNodes)
            if (require("Lexical").isHTMLElement(_n17) && void 0 !== z(_n17))
              return !0;
          return !1;
        })(e)
          ? G("check")
          : G("bullet");
      return (
        require("Lexical").$setDirectionFromDOM(n, e),
        {
          after: function after(e) {
            return H(e, n);
          },
          node: n,
        }
      );
    }
    function G(e, n) {
      if (e === void 0) {
        e = "number";
      }
      if (n === void 0) {
        n = 1;
      }
      return require("Lexical").$applyNodeReplacement(new _V(e, n));
    }
    function J(e) {
      return e instanceof _V;
    }
    var X = _require_Lexical.createState("listTaskItem", {
        parse: function parse(e) {
          return "checked" === e || "unchecked" === e ? e : "";
        },
      }),
      Z = _require_Lexical.nodeSchema()({
        checked: _require_Lexical.withAccessors(
          _require_Lexical.optional(_require_Lexical.booleanValue()),
          { setter: { field: "__checked" } },
        ),
        indent: _require_Lexical.withAccessors(
          _require_Lexical.numberValue(0, {
            clamp: !0,
            integer: !0,
            max: 128,
            min: 0,
          }),
          { derived: !0 },
        ),
        value: _require_Lexical.withField(_require_Lexical.numberValue(1), {
          derived: !0,
          field: "__value",
        }),
      });
    var _Q2 = (function (_t$ElementNode2) {
      function Q(e, t, n) {
        var _this2;
        if (e === void 0) {
          e = 1;
        }
        if (t === void 0) {
          t = void 0;
        }
        ((_this2 = _t$ElementNode2.call(this, n) || this),
          (_this2.__value = void 0 === e ? 1 : e),
          (_this2.__checked = t));
        return _this2;
      }
      babelHelpers.inheritsLoose(Q, _t$ElementNode2);
      var _proto2 = Q.prototype;
      _proto2.$config = function $config() {
        return this.config("listitem", {
          $transform: function $transform(e) {
            var n = e.getParent();
            if (J(n))
              ("check" !== n.getListType() &&
                null != e.getLatest().__checked &&
                e.setChecked(void 0),
                "check" === n.getListType() && oe(e));
            else if (n) {
              var _r11 = e.createParentElementNode();
              J(_r11) || o(340);
              var _i1 = [e];
              for (var _n18 of ["previous", "next"]) {
                _i1.reverse();
                for (var _ref2 of require("Lexical").$getSiblingCaret(
                  e,
                  _n18,
                )) {
                  var _r12 = _ref2.origin;
                  if (!le(_r12)) break;
                  _i1.push(_r12);
                }
              }
              var _s5 = require("Lexical").INTERNAL_isNodeStructureEnforced(
                  require("Lexical").$getEditor(),
                ),
                _l3 = _s5
                  ? (function (e, n) {
                      var r = require("Lexical").$getSelection();
                      if (!require("Lexical").$isRangeSelection(r)) return null;
                      var i = e.getKey(),
                        o = n[0].getIndexWithinParent(),
                        s = [r.anchor, r.focus]
                          .filter(function (e) {
                            return "element" === e.type && e.key === i;
                          })
                          .map(function (e) {
                            return { offset: e.offset, point: e };
                          });
                      return 0 === s.length
                        ? null
                        : function (e) {
                            for (var _ref4 of s) {
                              var _e23 = _ref4.point;
                              var _t17 = _ref4.offset;
                              if (_t17 <= o) _e23.set(i, _t17, "element");
                              else if (_t17 < o + n.length) {
                                var _r13 = n[_t17 - o - 1];
                                _e23.set(
                                  _r13.getKey(),
                                  _r13.getChildrenSize(),
                                  "element",
                                );
                              } else
                                _e23.set(i, _t17 - n.length + 1, "element");
                            }
                          };
                    })(n, _i1)
                  : null;
              if (
                (e.insertBefore(_r11),
                _r11.splice(0, 0, _i1),
                null !== _l3 && _l3(_r11),
                _s5)
              )
                for (
                  var _e24 = n;
                  null !== _e24 &&
                  !require("Lexical").$isRootOrShadowRoot(_e24);
                  _e24 = _e24.getParent()
                )
                  _e24.markDirty();
              require("Lexical").$isRootOrShadowRoot(n) ||
                _s5 ||
                (require("Lexical").$insertNodeToNearestRootAtCaret(
                  _r11,
                  require("Lexical").$rewindSiblingCaret(
                    require("Lexical").$getSiblingCaret(_r11, "next"),
                  ),
                  {
                    $shouldSplit: function $shouldSplit() {
                      return !1;
                    },
                    removeEmptyDestination: !0,
                  },
                ),
                n.isEmpty() && n.isAttached() && n.remove());
            }
          },
          children: ["inline", _V],
          extends: require("Lexical").ElementNode,
          generated: F,
          importDOM: require("Lexical").buildImportMap({
            li: function li() {
              return { conversion: ee, priority: 0 };
            },
          }),
          json: Z,
        });
      };
      _proto2.createDOM = function createDOM(e) {
        var n = require("Lexical").$getDocument().createElement("li");
        return (this.updateListItemDOM(null, n, e), n);
      };
      _proto2.updateListItemDOM = function updateListItemDOM(e, n, r) {
        (!(function (e, t) {
          var n = ie(t);
          void 0 === n || J(t.getFirstChild())
            ? (e.removeAttribute("role"),
              e.removeAttribute("tabIndex"),
              e.removeAttribute("aria-checked"))
            : (e.setAttribute("role", "checkbox"),
              e.setAttribute("tabIndex", "-1"),
              e.setAttribute("aria-checked", n ? "true" : "false"));
        })(n, this),
          ae(n, this),
          (function (e, n, r) {
            var i = n.list;
            if (!i) return;
            var o = i.listitem,
              s = i.nested && i.nested.listitem,
              l = ie(r),
              a = r.getChildren().some(function (e) {
                return J(e);
              }),
              c = [];
            (void 0 !== i.listitemChecked && c.push(i.listitemChecked),
              void 0 !== i.listitemUnchecked && c.push(i.listitemUnchecked),
              void 0 !== s &&
                c.push.apply(
                  c,
                  Array.from(require("Lexical").normalizeClassNames(s)),
                ),
              c.length > 0 &&
                require("Lexical").removeClassNamesFromElement.apply(
                  require("Lexical"),
                  [e].concat(Array.from(c)),
                ));
            var u = [];
            if (
              (void 0 !== o &&
                u.push.apply(
                  u,
                  Array.from(require("Lexical").normalizeClassNames(o)),
                ),
              void 0 !== l)
            ) {
              var _e25 = l ? i.listitemChecked : i.listitemUnchecked;
              void 0 !== _e25 && u.push(_e25);
            }
            (void 0 !== s &&
              a &&
              u.push.apply(
                u,
                Array.from(require("Lexical").normalizeClassNames(s)),
              ),
              u.length > 0 &&
                require("Lexical").addClassNamesToElement.apply(
                  require("Lexical"),
                  [e].concat(Array.from(u)),
                ));
          })(n, r.theme, this));
        var i = e ? e.__style : "",
          o = this.__style;
        (i !== o && require("Lexical").setDOMStyleFromCSS(n.style, o, i),
          (function (e, n, r) {
            var i = n.__textStyle,
              o = r ? r.__textStyle : "";
            if (null !== r && o === i) return;
            var s = require("Lexical").getStyleObjectFromCSS(i);
            for (var _t18 in s)
              e.style.setProperty("--listitem-marker-" + _t18, s[_t18]);
            if ("" !== o)
              for (var _n19 in require("Lexical").getStyleObjectFromCSS(o))
                _n19 in s ||
                  e.style.removeProperty("--listitem-marker-" + _n19);
          })(n, this, e));
      };
      _proto2.updateDOM = function updateDOM(e, n, r) {
        var i = n;
        return (
          this.updateListItemDOM(e, i, r),
          e.__value !== this.__value &&
            (function (e) {
              var n = e.getNextSibling();
              if (le(n)) {
                var _e26 = require("Lexical")
                  .$getEditor()
                  .getElementByKey(n.getKey());
                null !== _e26 && ae(_e26, n);
              }
            })(this),
          !1
        );
      };
      _proto2.exportDOM = function exportDOM(e) {
        var n = ce;
        var r;
        ce = !0;
        try {
          r = this.createDOM(e._config);
        } finally {
          ce = n;
        }
        var i = this.getFormatType();
        i && (r.style.textAlign = i);
        var o = this.getDirection();
        return (
          o && (r.dir = o),
          c(this)
            ? {
                after: function after(e) {
                  if (require("Lexical").isHTMLElement(e)) {
                    var _n20 = e.previousElementSibling;
                    if (
                      require("Lexical").isHTMLElement(_n20) &&
                      "LI" === _n20.nodeName
                    ) {
                      for (; e.firstChild; ) _n20.append(e.firstChild);
                      e.remove();
                    }
                  }
                  return e;
                },
                element: r,
              }
            : { element: r }
        );
      };
      Q.importJSON = function importJSON(e) {
        return (function (e, n) {
          return require("Lexical").$create(e).updateFromJSON(n);
        })(this, e);
      };
      _proto2.append = function append() {
        for (var _n21 = 0; _n21 < arguments.length; _n21++) {
          var _r14 =
            _n21 < 0 || arguments.length <= _n21 ? undefined : arguments[_n21];
          if (
            require("Lexical").$isElementNode(_r14) &&
            this.canMergeWith(_r14)
          ) {
            var _e27 = _r14.getChildren(),
              _n22 = this.getLastChild();
            (require("Lexical").$isParagraphNode(_r14) &&
              _e27.length > 0 &&
              null !== _n22 &&
              !require("Lexical").$isLineBreakNode(_n22) &&
              (!require("Lexical").$isElementNode(_n22) || _n22.isInline()) &&
              _t$ElementNode2.prototype.append.call(
                this,
                require("Lexical").$createLineBreakNode(),
              ),
              this.append.apply(this, Array.from(_e27)),
              _r14.remove());
          } else _t$ElementNode2.prototype.append.call(this, _r14);
        }
        return this;
      };
      _proto2.replace = function replace(e, n) {
        if (le(e)) return _t$ElementNode2.prototype.replace.call(this, e);
        this.setIndent(0);
        var r = this.getParentOrThrow();
        if (!J(r)) return e;
        if (r.__first === this.getKey()) r.insertBefore(e);
        else if (r.__last === this.getKey()) r.insertAfter(e);
        else {
          var _n23 = require("Lexical").$copyNode(r);
          var _i10 = this.getNextSibling();
          for (; _i10; ) {
            var _e28 = _i10;
            ((_i10 = _i10.getNextSibling()), _n23.append(_e28));
          }
          (r.insertAfter(e), e.insertAfter(_n23));
        }
        var i = this.__key;
        var s = 0;
        if (
          (n &&
            (require("Lexical").$isElementNode(e) || o(139),
            (s = e.getChildrenSize()),
            e.splice(s, 0, this.getChildren())),
          n && require("Lexical").$isElementNode(e))
        ) {
          var _n24 = require("Lexical").$getSelection();
          if (require("Lexical").$isRangeSelection(_n24))
            for (var _t19 of _n24.getStartEndPoints())
              _t19.key === i &&
                "element" === _t19.type &&
                _t19.set(e.getKey(), s + _t19.offset, "element");
        }
        return (this.remove(), 0 === r.getChildrenSize() && r.remove(), e);
      };
      _proto2.insertAfter = function insertAfter(e, n) {
        if (n === void 0) {
          n = !0;
        }
        var r = this.getParentOrThrow();
        if ((J(r) || o(39), le(e)))
          return _t$ElementNode2.prototype.insertAfter.call(this, e, n);
        var i = this.getNextSiblings();
        if ((r.insertAfter(e, n), 0 !== i.length)) {
          var _o0 = require("Lexical").$copyNode(r),
            _s6 = i[0];
          ("number" === _o0.getListType() && le(_s6) && _o0.setStart(u(0, _s6)),
            i.forEach(function (e) {
              return _o0.append(e);
            }),
            e.insertAfter(_o0, n));
        }
        return e;
      };
      _proto2.remove = function remove(e) {
        var t = this.getPreviousSibling(),
          n = this.getNextSibling();
        (_t$ElementNode2.prototype.remove.call(this, e),
          t &&
            n &&
            c(t) &&
            c(n) &&
            t.getFirstChild().getListType() ===
              n.getFirstChild().getListType() &&
            (C(t.getFirstChild(), n.getFirstChild()), n.remove()));
      };
      _proto2.resetOnCopyNodeFrom = function resetOnCopyNodeFrom(e) {
        (_t$ElementNode2.prototype.resetOnCopyNodeFrom.call(this, e),
          e.getChecked() && this.setChecked(!1),
          "checked" === require("Lexical").$getState(e, X) &&
            require("Lexical").$setState(this, X, "unchecked"));
      };
      _proto2.insertNewAfter = function insertNewAfter(e, n) {
        if (n === void 0) {
          n = !0;
        }
        var r = require("Lexical").$copyNode(this);
        return (this.insertAfter(r, n), r);
      };
      _proto2.collapseAtStart = function collapseAtStart(e) {
        var _t$$createParagraphNo;
        if (c(this)) return !1;
        var n = this.getParentOrThrow();
        if (le(n.getParentOrThrow())) return (b(this), !0);
        var r = (_t$$createParagraphNo =
            require("Lexical").$createParagraphNode()).append.apply(
            _t$$createParagraphNo,
            Array.from(this.getChildren()),
          ),
          i = this.getNextSiblings();
        if (i.length > 0) {
          var _e29 = require("Lexical").$copyNode(n);
          (_e29.append.apply(_e29, Array.from(i)), n.insertAfter(_e29));
        }
        return (
          n.insertAfter(r),
          this.remove(),
          0 === n.getChildrenSize() && n.remove(),
          r.selectStart(),
          !0
        );
      };
      _proto2.getValue = function getValue() {
        return this.getLatest().__value;
      };
      _proto2.setValue = function setValue(e) {
        var t = this.getWritable();
        return ((t.__value = e), t);
      };
      _proto2.getChecked = function getChecked() {
        var e = this.getLatest();
        var t;
        var n = this.getParent();
        return (
          J(n) && (t = n.getListType()),
          "check" === t ? Boolean(e.__checked) : void 0
        );
      };
      _proto2.setChecked = function setChecked(e) {
        var t = this.getWritable();
        return ((t.__checked = e), t);
      };
      _proto2.toggleChecked = function toggleChecked() {
        var e = this.getWritable();
        return e.setChecked(!e.__checked);
      };
      _proto2.getIndent = function getIndent() {
        var e = this.getParent();
        if (null === e || !this.isAttached()) return this.getLatest().__indent;
        var t = e.getParentOrThrow(),
          n = 0;
        for (; le(t); ) ((t = t.getParentOrThrow().getParentOrThrow()), n++);
        return n;
      };
      _proto2.setIndent = function setIndent(e) {
        ("number" != typeof e && o(117), (e = Math.floor(e)) >= 0 || o(199));
        var t = e;
        var n = this.getIndent();
        for (; n !== t; ) n < t ? (E(this), n++) : (b(this), n--);
        return this;
      };
      _proto2.canInsertAfter = function canInsertAfter(e) {
        return le(e);
      };
      _proto2.canReplaceWith = function canReplaceWith(e) {
        return le(e);
      };
      _proto2.canMergeWith = function canMergeWith(e) {
        return le(e) || require("Lexical").$isParagraphNode(e);
      };
      _proto2.INTERNAL_$liftsFromStructure =
        function INTERNAL_$liftsFromStructure(e, n) {
          if (n === void 0) {
            n = !1;
          }
          if (!J(e) || this.getChildrenSize() <= 1) return !1;
          if (n) return !0;
          var r = require("Lexical").$getEditor(),
            i = this.getKey();
          return (
            !r.getEditorState()._nodeMap.has(i) || r._cloneNotNeeded.has(i)
          );
        };
      _proto2.extractWithChild = function extractWithChild(e, n) {
        if (!require("Lexical").$isRangeSelection(n)) return !1;
        var r = n.anchor.getNode(),
          i = n.focus.getNode();
        return (
          this.isParentOf(r) &&
          this.isParentOf(i) &&
          this.getTextContent().length === n.getTextContent().length
        );
      };
      _proto2.isParentRequired = function isParentRequired() {
        return !0;
      };
      _proto2.createParentElementNode = function createParentElementNode() {
        return G("bullet");
      };
      _proto2.canMergeWhenEmpty = function canMergeWhenEmpty() {
        return !0;
      };
      return Q;
    })(_require_Lexical.ElementNode);
    function ee(e) {
      if (e.classList.contains("task-list-item"))
        for (var _t20 of e.children)
          if ("INPUT" === _t20.tagName) return te(_t20);
      if (e.classList.contains("joplin-checkbox"))
        for (var _t21 of e.children)
          if (
            _t21.classList.contains("checkbox-wrapper") &&
            _t21.children.length > 0 &&
            "INPUT" === _t21.children[0].tagName
          )
            return te(_t21.children[0]);
      var n = re(z(e));
      return (
        require("Lexical").$setFormatFromDOM(n, e),
        {
          after: ne.bind(null, n),
          node: require("Lexical").$setDirectionFromDOM(n, e),
        }
      );
    }
    function te(e) {
      if ("checkbox" !== e.getAttribute("type")) return { node: null };
      var t = re(e.hasAttribute("checked"));
      return { after: ne.bind(null, t), node: t };
    }
    function ne(e, n) {
      if (ue(e)) return w(e, n);
      var r = n[0];
      return 1 === n.length &&
        require("Lexical").$isParagraphNode(r) &&
        !e.getFormatType() &&
        r.getFormatType()
        ? (e.setFormat(r.getFormatType()), r.getChildren())
        : n;
    }
    function re(e) {
      return require("Lexical").$applyNodeReplacement(new _Q2(void 0, e));
    }
    function ie(e) {
      var n = e.getChecked();
      if (void 0 !== n || !J(e.getParent())) return n;
      var r = require("Lexical").$getState(e, X);
      return "" === r ? void 0 : "checked" === r;
    }
    function oe(e) {
      var n = require("Lexical").$getState(e, X);
      "" !== n &&
        (null == e.getLatest().__checked && e.setChecked("checked" === n),
        require("Lexical").$setState(e, X, ""));
    }
    function se(e, n) {
      var r = e.getParent();
      return J(r) && "check" === r.getListType()
        ? e.setChecked(n)
        : (null != e.getLatest().__checked && e.setChecked(void 0),
          require("Lexical").$setState(
            e,
            X,
            void 0 === n ? "" : n ? "checked" : "unchecked",
          ));
    }
    function le(e) {
      return e instanceof _Q2;
    }
    function ae(e, t) {
      if (ce) return void (e.value = t.__value);
      var n = t.getParent();
      if (J(n) && "number" === n.getListType()) {
        var _r15 = t.getPreviousSibling(),
          _i11 = le(_r15) ? _r15.getValue() + 1 : n.getStart();
        if (t.__value !== _i11) return void (e.value = t.__value);
      }
      e.hasAttribute("value") && e.removeAttribute("value");
    }
    var ce = !1;
    function ue(e) {
      return le(e) && e.isShadowRoot();
    }
    var de = "data-lexical-checkbox";
    function ge(e) {
      var n = e.firstElementChild;
      return null !== n &&
        n.hasAttribute(de) &&
        require("Lexical").isHTMLElement(n)
        ? n
        : null;
    }
    function fe(e) {
      if (!ue(e)) return null;
      var n = e.getFirstChild();
      return require("Lexical").$isParagraphNode(n) ? n : null;
    }
    function he(e) {
      if (!require("Lexical").$isParagraphNode(e)) return !1;
      var n = e.getParent();
      return ue(n) && e.is(n.getFirstChild());
    }
    function pe(e) {
      if (!J(e.getParent())) return;
      var n = e.getFirstChild();
      (require("Lexical").$isParagraphNode(n) &&
        (function (e, n) {
          var r = n.getLatest(),
            i = e.getLatest();
          if (
            (0 !== r.__format &&
              (e.setFormat(n.getFormatType()), n.setFormat("")),
            null !== r.__dir &&
              (e.setDirection(n.getDirection()), n.setDirection(null)),
            0 !== r.__indent && n.setIndent(0),
            require("Lexical").INTERNAL_$moveNodeState(n, e, !0),
            r.__textFormat !== i.__textFormat ||
              r.__textStyle !== i.__textStyle)
          ) {
            var _o1 = require("Lexical")
              .$getEditor()
              .getEditorState()
              ._nodeMap.get(n.getKey());
            void 0 === _o1 ||
            (_o1.__textFormat === r.__textFormat &&
              _o1.__textStyle === r.__textStyle)
              ? n.setTextFormat(i.__textFormat).setTextStyle(i.__textStyle)
              : e.setTextFormat(r.__textFormat).setTextStyle(r.__textStyle);
          }
        })(e, n),
        e.getChildrenSize() > 1 &&
          (function (e) {
            var n = e.getChildren();
            if (0 === n.filter(J).length) return;
            var r = e,
              i = null;
            for (var _o10 of n)
              if (!_o10.is(n[0]) || J(_o10))
                if (J(_o10)) {
                  var _n25 = require("Lexical").$copyNode(e);
                  (_n25.setChecked(void 0),
                    r.insertAfter(_n25),
                    _n25.append(_o10),
                    (r = _n25),
                    (i = null));
                } else
                  r !== e &&
                    (null === i &&
                      ((i = require("Lexical").$copyNode(e)),
                      r.insertAfter(i),
                      (r = i)),
                    i.append(_o10));
            e.isEmpty() && e.remove();
          })(e));
    }
    function me(e, n, r) {
      if (r === void 0) {
        r = !0;
      }
      var i = e.getFirstChild(),
        o = n.anchor;
      if (
        !require("Lexical").$isParagraphNode(i) ||
        (!o.getNode().is(i) && !i.isParentOf(o.getNode())) ||
        !require("Lexical").$isParagraphNode(i)
      ) {
        var _n26 = require("Lexical").$copyNode(e);
        return (e.insertAfter(_n26, r), _n26.selectStart(), _n26);
      }
      n.isCollapsed() || n.removeText();
      var s =
          i.isEmpty() ||
          ("element" === n.anchor.type
            ? n.anchor.offset >= i.getChildrenSize()
            : (function (e, n) {
                var r = n.anchor.getNode(),
                  i = e.getLastDescendant();
                return (
                  null === i ||
                  (r.is(i) &&
                    (!require("Lexical").$isTextNode(r) ||
                      n.anchor.offset === r.getTextContentSize()))
                );
              })(i, n)),
        l =
          !s &&
          (function (e, t) {
            var n = t.anchor.getNode(),
              r = e.getFirstDescendant();
            return 0 === t.anchor.offset && (null === r || n.is(r) || n.is(e));
          })(i, n);
      if (s) {
        var _i12 = require("Lexical").$copyNode(e);
        return (
          e.insertAfter(_i12, r),
          _i12
            .append(
              require("Lexical")
                .$createParagraphNode()
                .setTextFormat(n.format)
                .setTextStyle(n.style),
            )
            .selectStart(),
          _i12
        );
      }
      var a = require("Lexical").$copyNode(e);
      if (
        (a.setChecked(e.getChecked()),
        e.getChecked() && e.setChecked(!1),
        e.insertBefore(a),
        l)
      )
        a.append(require("Lexical").$createParagraphNode());
      else {
        var _t$$createParagraphNo2;
        var _t$INTERNAL_$removeTe =
            require("Lexical").INTERNAL_$removeTextAndSplitBlock(n),
          _e30 = _t$INTERNAL_$removeTe[0],
          _r16 = _t$INTERNAL_$removeTe[1],
          _o11 = i.is(_e30) ? i.getChildren().slice(0, _r16) : [];
        a.append(
          (_t$$createParagraphNo2 =
            require("Lexical").$createParagraphNode()).append.apply(
            _t$$createParagraphNo2,
            Array.from(_o11),
          ),
        );
      }
      return (i.selectStart(), e);
    }
    var _e = new Set([
        " ",
        "Alt",
        "ArrowDown",
        "ArrowLeft",
        "ArrowUp",
        "CapsLock",
        "Control",
        "Escape",
        "Meta",
        "Shift",
      ]),
      Ne = _require_Lexical.createCommand("INSERT_CHECK_LIST_COMMAND");
    function ye(e, n) {
      var r = (n && n.disableTakeFocusOnClick) || !1,
        i =
          "boolean" == typeof r
            ? function () {
                return r;
              }
            : r.peek.bind(r),
        o = function o(e) {
          var n = e.target;
          if (!require("Lexical").isHTMLElement(n)) return !1;
          var r = n.__lexicalCheckListLastHandled;
          return void 0 !== r && e.timeStamp - r < 500;
        },
        s = new Map();
      var l = "none";
      var a = function a(e) {
          l = (function (e, t) {
            var n = !1;
            return (
              Se(e, function () {
                ((n = !0), e.preventDefault(), t && e.stopPropagation());
              }),
              n
            );
          })(e, i())
            ? "checkMark"
            : "content";
        },
        c = function c() {
          ("content" === l && Te(e), (l = "none"));
        };
      return require("Lexical").mergeRegister(
        e.registerCommand(
          Ne,
          function () {
            return (p("check"), !0);
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          require("Lexical").KEY_ARROW_DOWN_COMMAND,
          function (t) {
            return be(t, e, !1);
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          require("Lexical").KEY_ARROW_UP_COMMAND,
          function (t) {
            return be(t, e, !0);
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          require("Lexical").KEY_ESCAPE_COMMAND,
          function () {
            if (null != Ee(e)) {
              var _t22 = e.getRootElement();
              return (null != _t22 && _t22.focus(), !0);
            }
            return !1;
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          require("Lexical").KEY_SPACE_COMMAND,
          function (n) {
            var r = Ee(e);
            return !(
              null == r ||
              !e.isEditable() ||
              (e.update(function () {
                var e = require("Lexical").$getNearestNodeFromDOMNode(r);
                le(e) && (n.preventDefault(), $e(e));
              }),
              0)
            );
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          require("Lexical").KEY_ARROW_LEFT_COMMAND,
          function (n) {
            return null !== Ee(e)
              ? (Te(e), !1)
              : e.read("latest", function () {
                  var r = require("Lexical").$getSelection();
                  if (
                    require("Lexical").$isRangeSelection(r) &&
                    r.isCollapsed()
                  ) {
                    var _i13 = r.anchor,
                      _o12 = "element" === _i13.type;
                    if (_o12 || 0 === _i13.offset) {
                      var _r17 = _i13.getNode(),
                        _s7 = require("Lexical").$findMatchingParent(
                          _r17,
                          function (e) {
                            return (
                              require("Lexical").$isElementNode(e) &&
                              !e.isInline()
                            );
                          },
                        ),
                        _l4 = he(_s7) ? _s7.getParent() : _s7;
                      if (
                        le(_l4) &&
                        J(_l4.getParent()) &&
                        void 0 !== ie(_l4) &&
                        (_o12 || _l4.getFirstDescendant() === _r17)
                      ) {
                        var _r18 = e.getElementByKey(_l4.__key),
                          _i14 = null == _r18 ? null : ge(_r18) || _r18;
                        if (
                          null != _i14 &&
                          require("Lexical").getActiveElement(_i14) !== _i14
                        )
                          return (_i14.focus(), n.preventDefault(), !0);
                      }
                    }
                  }
                  return !1;
                });
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        e.registerRootListener(function (n) {
          if (null !== n)
            return require("Lexical").mergeRegister(
              require("Lexical").registerEventListeners(n, {
                click: function click(e) {
                  (c(),
                    (function (e) {
                      o(e) || Ce(e, i());
                    })(e));
                },
                pointerup: function pointerup(e) {
                  (c(),
                    (function (e) {
                      if ("touch" !== e.pointerType) return;
                      var n = s.get(e.pointerId);
                      (s["delete"](e.pointerId),
                        (void 0 !== n &&
                          (Math.abs(e.clientX - n.x) > 10 ||
                            Math.abs(e.clientY - n.y) > 10)) ||
                          o(e) ||
                          ((function (e) {
                            var n = e.target;
                            require("Lexical").isHTMLElement(n) &&
                              (n.__lexicalCheckListLastHandled = e.timeStamp);
                          })(e),
                          Ce(e, i())));
                    })(e));
                },
              }),
              require("Lexical").registerEventListeners(
                n,
                {
                  beforeinput: function beforeinput() {
                    return Te(e);
                  },
                  focusin: function focusin() {
                    require("Lexical").IS_FIREFOX && "content" === l && Te(e);
                  },
                  keydown: function keydown(n) {
                    (!_e.has(n.key) ||
                      (" " === n.key &&
                        (function (e) {
                          var n = Ee(e);
                          return (
                            null !== n &&
                            e.read("latest", function () {
                              var e =
                                  require("Lexical").$getNearestNodeFromDOMNode(
                                    n,
                                  ),
                                r = require("Lexical").$getSelection();
                              return (
                                !(
                                  !le(e) ||
                                  !require("Lexical").$isRangeSelection(r)
                                ) &&
                                [r.anchor, r.focus].some(function (t) {
                                  var n = t.getNode();
                                  return !n.is(e) && !e.isParentOf(n);
                                })
                              );
                            })
                          );
                        })(e))) &&
                      Te(e);
                  },
                  mousedown: a,
                  pointercancel: function pointercancel(e) {
                    s["delete"](e.pointerId);
                  },
                  pointerdown: function pointerdown(e) {
                    ((function (e) {
                      "touch" === e.pointerType &&
                        s.set(e.pointerId, { x: e.clientX, y: e.clientY });
                    })(e),
                      a(e));
                  },
                },
                { capture: !0 },
              ),
              require("Lexical").registerEventListener(n, "touchstart", a, {
                capture: !0,
                passive: !1,
              }),
            );
        }),
      );
    }
    function Se(n, r) {
      var i = n.target;
      if (!require("Lexical").isHTMLElement(i)) return;
      if (i.hasAttribute(de)) {
        var _e31 = require("Lexical").getParentElement(i);
        return void (null !== _e31 && xe(_e31) && r());
      }
      var o = i.firstChild;
      if (
        require("Lexical").isHTMLElement(o) &&
        ("UL" === o.tagName || "OL" === o.tagName)
      )
        return;
      if (!xe(i) || null !== ge(i)) return;
      var s = null,
        l = null;
      if ("clientX" in n) s = n.clientX;
      else if ("touches" in n) {
        var _e32 = n.touches;
        _e32.length > 0 && ((s = _e32[0].clientX), (l = "touch"));
      }
      if (null == s) return;
      var a = i.getBoundingClientRect(),
        c = s / require("LexicalUtils").calculateZoomLevel(i),
        u = i.ownerDocument.defaultView,
        d = u ? u.getComputedStyle(i, "::before") : { width: "0px" },
        g = parseFloat(d.width),
        f =
          "touch" === l || ("pointerType" in n && "touch" === n.pointerType)
            ? 32
            : 0;
      ("rtl" === i.dir
        ? c < a.right + f && c > a.right - g - f
        : c > a.left - f && c < a.left + g + f) && r();
    }
    function Ce(e, n) {
      Se(e, function () {
        if (require("Lexical").isHTMLElement(e.target)) {
          var _r19 = e.target,
            _i15 = require("Lexical").getNearestEditorFromDOMNode(_r19);
          null != _i15 &&
            _i15.isEditable() &&
            _i15.update(function () {
              var e = require("Lexical").$getNearestNodeFromDOMNode(_r19);
              le(e) &&
                (n
                  ? (require("Lexical").$addUpdateTag(
                      require("Lexical").SKIP_SELECTION_FOCUS_TAG,
                    ),
                    require("Lexical").$addUpdateTag(
                      require("Lexical").SKIP_DOM_SELECTION_TAG,
                    ))
                  : Le(_r19),
                $e(e));
            });
        }
      });
    }
    function Te(e) {
      var n = e.getRootElement(),
        r = n ? require("Lexical").getActiveElement(n) : null;
      null !== n &&
        require("Lexical").isHTMLElement(r) &&
        null !== ve(r) &&
        n.focus({ preventScroll: !0 });
    }
    function $e(e) {
      var t = e.getParent();
      J(t) && "check" === t.getListType() ? e.toggleChecked() : se(e, !ie(e));
    }
    function xe(e) {
      var t = e.parentNode;
      return (
        "LI" === e.tagName &&
        null != t &&
        ("check" === t.__lexicalListType ||
          e.hasAttribute("aria-checked") ||
          null !== ge(e))
      );
    }
    function ve(e) {
      if (e.hasAttribute(de)) {
        var _n27 = require("Lexical").getParentElement(e);
        return null !== _n27 && xe(_n27) ? _n27 : null;
      }
      return xe(e) ? e : null;
    }
    function Le(e) {
      var t = ve(e) || e;
      (ge(t) || t).focus();
    }
    function Ee(e) {
      var n = e.getRootElement(),
        r = n ? require("Lexical").getActiveElement(n) : null;
      return require("Lexical").isHTMLElement(r) ? ve(r) : null;
    }
    function be(e, n, r) {
      var i = Ee(n);
      if (null != i) {
        var _o13 = null;
        n.update(
          function () {
            var s = require("Lexical").$getNearestNodeFromDOMNode(i);
            if (!le(s)) return;
            var l = (function (e, t) {
              var n = t ? e.getPreviousSibling() : e.getNextSibling(),
                r = e;
              for (; null == n && le(r); )
                ((r = r.getParentOrThrow().getParent()),
                  null != r &&
                    (n = t ? r.getPreviousSibling() : r.getNextSibling()));
              for (; le(n); ) {
                var _e33 = t ? n.getLastChild() : n.getFirstChild();
                if (!J(_e33)) return n;
                n = t ? _e33.getLastChild() : _e33.getFirstChild();
              }
              return null;
            })(s, r);
            null != l &&
              (l.selectStart(),
              null != n.getElementByKey(l.__key) &&
                (e.preventDefault(), (_o13 = l.__key)));
          },
          {
            onUpdate: function onUpdate() {
              var e = null === _o13 ? null : n.getElementByKey(_o13);
              null != e && Le(e);
            },
          },
        );
      }
      return !1;
    }
    var _Ae = (function (_Q) {
      function Ae() {
        return _Q.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(Ae, _Q);
      var _proto3 = Ae.prototype;
      _proto3.$config = function $config() {
        return this.config("listitem", {
          $transform: pe,
          children: "block",
          extends: _Q2,
          head: { klass: require("Lexical").ParagraphNode, unlessOnly: [_V] },
        });
      };
      _proto3.isShadowRoot = function isShadowRoot() {
        return !0;
      };
      _proto3.updateListItemDOM = function updateListItemDOM(e, n, r) {
        _Q.prototype.updateListItemDOM.call(this, e, n, r);
        var i = n.getAttribute("aria-checked");
        var o = ge(n);
        if (null !== i) {
          if (
            (n.removeAttribute("role"),
            n.removeAttribute("tabIndex"),
            n.removeAttribute("aria-checked"),
            null === o)
          ) {
            ((o = require("Lexical").$getDocument().createElement("span")),
              o.setAttribute(de, "true"),
              o.setAttribute("role", "checkbox"),
              o.setAttribute("tabIndex", "-1"),
              (o.contentEditable = "false"));
            var _e34 = r.theme.list;
            (_e34 &&
              _e34.listitemCheckbox &&
              require("Lexical").addClassNamesToElement(
                o,
                _e34.listitemCheckbox,
              ),
              n.insertBefore(o, n.firstChild));
          }
          o.setAttribute("aria-checked", i);
        } else null !== o && o.remove();
      };
      _proto3.getDOMSlot = function getDOMSlot(e) {
        var t = _Q.prototype.getDOMSlot.call(this, e),
          n = ge(e);
        return null === n ? t : t.withAfter(n);
      };
      _proto3.append = function append() {
        for (
          var _len3 = arguments.length, e = new Array(_len3), _key3 = 0;
          _key3 < _len3;
          _key3++
        ) {
          e[_key3] = arguments[_key3];
        }
        for (var _n28 of e)
          if (le(_n28))
            (this.append.apply(this, Array.from(_n28.getChildren())),
              _n28.remove());
          else if (require("Lexical").INTERNAL_isInlineContent(_n28)) {
            var _e35 = this.getLastChild();
            require("Lexical").$isParagraphNode(_e35) && !_e35.isShadowRoot()
              ? _e35.append(_n28)
              : _Q.prototype.append.call(
                  this,
                  require("Lexical").$createParagraphNode().append(_n28),
                );
          } else _Q.prototype.append.call(this, _n28);
        return this;
      };
      _proto3.canMergeWith = function canMergeWith(e) {
        return le(e);
      };
      _proto3.collapseAtStart = function collapseAtStart(e) {
        return (function (e) {
          if (c(e)) return !1;
          var n = e.getParentOrThrow();
          if (le(n.getParent())) return (b(e), !0);
          require("Lexical").INTERNAL_$ensureHead(e);
          var r = e.getChildren();
          if (r.length > 1) {
            var _i16 = r[0],
              _o14 = e.getPreviousSibling();
            if (
              ue(_o14) &&
              _o14.getChildrenSize() > 1 &&
              !J(_o14.getFirstChild())
            )
              return (
                _o14.append.apply(_o14, Array.from(r)),
                e.remove(),
                _i16.selectStart(),
                !0
              );
            if (!require("Lexical").$isElementNode(_i16) || _i16.isEmpty()) {
              var _e36 = null !== _o14 ? _o14 : n.getPreviousSibling();
              if (require("Lexical").$isElementNode(_e36)) _e36.selectEnd();
              else {
                var _e37 = require("Lexical").$createParagraphNode();
                (n.insertBefore(_e37), _e37.select());
              }
              return !0;
            }
            var _s8 = e.getPreviousSiblings();
            if (_s8.length > 0) {
              var _e38 = require("Lexical").$copyNode(n);
              (_e38.append.apply(_e38, Array.from(_s8)), n.insertBefore(_e38));
            }
            return (
              n.insertBefore(_i16),
              e.splice(0, 0, [require("Lexical").$createParagraphNode()]),
              _i16.selectStart(),
              !0
            );
          }
          var i = r,
            o = e.getNextSiblings();
          if (o.length > 0) {
            var _e39 = require("Lexical").$copyNode(n);
            (_e39.append.apply(_e39, Array.from(o)), n.insertAfter(_e39));
          }
          var s = n;
          for (var _e40 of i) (s.insertAfter(_e40, !1), (s = _e40));
          (i.length > 0 && require("Lexical").INTERNAL_$moveNodeState(e, i[0]),
            e.remove(),
            0 === n.getChildrenSize() && n.remove());
          var l = i[0];
          return (require("Lexical").$isElementNode(l) && l.selectStart(), !0);
        })(this);
      };
      _proto3.insertNewAfter = function insertNewAfter(e, t) {
        if (t === void 0) {
          t = !0;
        }
        return me(this, e, t);
      };
      _proto3.replace = function replace(e, n) {
        var _this3 = this;
        return (function (e, n, r, i) {
          if (le(n) || !r) return i(n, r);
          var o = e.getChildren(),
            s = o[0],
            l = require("Lexical").$isParagraphNode(s) ? o.slice(1) : o;
          (i(n, !1),
            require("Lexical").$isElementNode(n) &&
              require("Lexical").$isParagraphNode(s) &&
              n.append.apply(n, Array.from(s.getChildren())));
          var a = n;
          for (var _e41 of l) (a.insertAfter(_e41, !1), (a = _e41));
          return n;
        })(this, e, n, function (e, t) {
          return _Q.prototype.replace.call(_this3, e, t);
        });
      };
      _proto3.exportDOM = function exportDOM(e) {
        var n = _Q.prototype.exportDOM.call(this, e);
        if (require("Lexical").isHTMLElement(n.element)) {
          var _e42 = ge(n.element);
          if (null !== _e42 && this.getChildrenSize() > 1 && !W(this))
            !(function (e, t) {
              for (var _t23 of [
                "contenteditable",
                "tabindex",
                "aria-labelledby",
                de,
              ])
                e.removeAttribute(_t23);
              var n = null === t ? "" : t.getTextContent();
              "" !== n && e.setAttribute("aria-label", n);
            })(_e42, this.getFirstChild());
          else if (null !== _e42) {
            var _t24 = n.element,
              _r20 = Array.from(_t24.attributes).map(function (_ref5) {
                var e = _ref5.name,
                  t = _ref5.value;
                return [e, t];
              });
            for (var _ref7 of _r20) {
              var _e43 = _ref7[0];
              _t24.removeAttribute(_e43);
            }
            (_t24.setAttribute("role", "checkbox"),
              _t24.setAttribute("tabIndex", "-1"),
              _t24.setAttribute(
                "aria-checked",
                _e42.getAttribute("aria-checked") || "false",
              ));
            for (var _ref9 of _r20) {
              var _e44 = _ref9[0];
              var _n29 = _ref9[1];
              _t24.hasAttribute(_e44) || _t24.setAttribute(_e44, _n29);
            }
            _e42.remove();
          }
        }
        var r = n.after,
          i = W(this);
        return babelHelpers["extends"]({}, n, {
          after: function after(e) {
            var n = e;
            if (require("Lexical").isHTMLElement(n) && "LI" === n.nodeName) {
              if (
                i &&
                (function (e) {
                  var n = e.previousElementSibling,
                    r = null === n ? null : n.lastElementChild;
                  if (
                    !require("Lexical").isHTMLElement(n) ||
                    "LI" !== n.nodeName ||
                    null === r ||
                    ("UL" !== r.nodeName && "OL" !== r.nodeName)
                  )
                    return !1;
                  var i = e.firstChild;
                  for (
                    null !== i && "P" === i.nodeName && i.remove();
                    e.firstChild;
                  )
                    n.append(e.firstChild);
                  return (e.remove(), !0);
                })(n)
              )
                return n;
              !(function (e) {
                var n = e.firstChild;
                if (
                  null === n ||
                  n !== e.lastChild ||
                  !require("Lexical").isHTMLElement(n) ||
                  "P" !== n.nodeName
                )
                  return;
                var r = [],
                  i = [];
                for (var _ref1 of Array.from(n.attributes)) {
                  var _t25 = _ref1.name;
                  var _o15 = _ref1.value;
                  if ("class" !== _t25) {
                    if ("style" === _t25) {
                      var _t26 = n.style;
                      for (var _n30 = 0; _n30 < _t26.length; _n30++) {
                        var _r21 = _t26.item(_n30),
                          _o16 = e.style.getPropertyValue(_r21),
                          _s9 = _t26.getPropertyValue(_r21);
                        if ("" === _o16)
                          i.push([_r21, _s9, _t26.getPropertyPriority(_r21)]);
                        else if (_o16 !== _s9) return;
                      }
                      continue;
                    }
                    if (
                      "dir" === _t25 ||
                      (_t25.startsWith("data-") &&
                        !_t25.startsWith("data-lexical-"))
                    ) {
                      var _n31 = e.getAttribute(_t25);
                      if (null === _n31) r.push([_t25, _o15]);
                      else if (_n31 !== _o15) return;
                      continue;
                    }
                    return;
                  }
                }
                for (var _ref11 of r) {
                  var _t27 = _ref11[0];
                  var _n32 = _ref11[1];
                  e.setAttribute(_t27, _n32);
                }
                for (var _ref13 of i) {
                  var _t28 = _ref13[0];
                  var _n33 = _ref13[1];
                  var _r22 = _ref13[2];
                  e.style.setProperty(_t28, _n33, _r22);
                }
                var o = n.firstChild;
                for (
                  null !== o &&
                  o === n.lastChild &&
                  require("Lexical").isHTMLElement(o) &&
                  "BR" === o.nodeName &&
                  0 === o.attributes.length &&
                  o.remove();
                  n.firstChild;
                )
                  e.insertBefore(n.firstChild, n);
                n.remove();
              })(n);
            }
            return (r && (n = r.call(this, n) || n), n);
          },
        });
      };
      return Ae;
    })(_Q2);
    var Pe = {
      $import: function $import(e, n) {
        var r;
        var o;
        return (
          (r = require("LexicalHtml").isElementOfTag(n, "ol")
            ? G("number", n.start)
            : (o = n).matches(
                  '[__lexicallisttype="check"], .contains-task-list, [data-is-checklist="1"]',
                ) ||
                null !==
                  o.querySelector(
                    ':scope > [aria-checked], :scope > li > [role="checkbox"][aria-checked]:first-child',
                  )
              ? G("check")
              : G("bullet")),
          require("Lexical").$setDirectionFromDOM(r, n),
          [
            r.splice(
              0,
              0,
              require("LexicalHtml").$propagateTextAlignToBlockChildren(
                H(e.$importChildren(n), r),
                n,
              ),
            ),
          ]
        );
      },
      match: (_require_LexicalHtml = require("LexicalHtml")).sel.tag(
        "ol",
        "ul",
      ),
      name: "@lexical/list/list",
    };
    function ke(e, n) {
      return ue(e)
        ? w(e, n)
        : (function (e) {
            var n = function n(e) {
              return require("LexicalHtml").$isBlockLevel(e) && !J(e);
            };
            if (!e.some(n) && !e.some(J)) return e;
            var r = [];
            var o = [];
            var s = function s() {
                o.length > 0 && (r.push({ lifted: !1, nodes: o }), (o = []));
              },
              l = require("Lexical").INTERNAL_isNodeStructureEnforced(
                require("Lexical").$getEditor(),
              );
            for (var _i17 of e)
              J(_i17)
                ? (s(), r.push({ lifted: !0, nodes: [_i17] }))
                : n(_i17)
                  ? (s(),
                    r.push(
                      require("Lexical").$isElementNode(_i17)
                        ? { lifted: !1, nodes: _i17.getChildren() }
                        : { lifted: l, nodes: [_i17] },
                    ))
                  : o.push(_i17);
            s();
            var a = [];
            for (var _e45 = 0; _e45 < r.length; _e45++)
              (a.length > 0 &&
                !r[_e45 - 1].lifted &&
                !r[_e45].lifted &&
                a.push(require("Lexical").$createLineBreakNode()),
                a.push.apply(a, Array.from(r[_e45].nodes)));
            return a;
          })(
            (function (e, n) {
              if (1 !== n.length) return n;
              var r = n[0];
              return require("Lexical").$isParagraphNode(r) &&
                !e.getFormatType() &&
                r.getFormatType()
                ? (e.setFormat(r.getFormatType()), r.getChildren())
                : n;
            })(e, n),
          );
    }
    var Oe = {
      $import: function $import(e, n) {
        var r = re(z(n));
        return (
          require("Lexical").$setFormatFromDOM(r, n),
          require("Lexical").$setDirectionFromDOM(r, n),
          [r.splice(0, 0, ke(r, e.$importChildren(n)))]
        );
      },
      match: _require_LexicalHtml.sel.tag("li"),
      name: "@lexical/list/li",
    };
    function Ie(e, n, r) {
      var o = require("LexicalHtml").isElementOfTag(r, "input")
        ? r
        : r.querySelector('input[type="checkbox"]');
      if (!o || "checkbox" !== o.getAttribute("type")) return [];
      var s = re(o.hasAttribute("checked"));
      return (
        require("Lexical").$setFormatFromDOM(s, n),
        require("Lexical").$setDirectionFromDOM(s, n),
        [s.splice(0, 0, ke(s, e.$importChildren(n)))]
      );
    }
    var Me = {
        $accepts: function $accepts(e) {
          return le(e) || J(e);
        },
        $packageRun: function $packageRun(e) {
          return [B(re(), e)];
        },
        name: "ListSchema",
      },
      Fe = [
        {
          $import: function $import(e, t, n) {
            var r = t.querySelector(':scope > input[type="checkbox"]');
            return r ? Ie(e, t, r) : n();
          },
          match: _require_LexicalHtml.sel.tag("li").classAll("task-list-item"),
          name: "@lexical/list/li-task-list-item",
        },
        {
          $import: function $import(e, t, n) {
            var r = t.querySelector(":scope > .checkbox-wrapper");
            if (!r) return n();
            var i = r.querySelector(':scope > input[type="checkbox"]');
            return i ? Ie(e, t, i) : n();
          },
          match: _require_LexicalHtml.sel.tag("li").classAll("joplin-checkbox"),
          name: "@lexical/list/li-joplin-checkbox",
        },
        Pe,
        Oe,
      ],
      Re = _require_Lexical.createCommand("UPDATE_LIST_START_COMMAND"),
      De = _require_Lexical.createCommand("INSERT_UNORDERED_LIST_COMMAND"),
      we = _require_Lexical.createCommand("INSERT_ORDERED_LIST_COMMAND"),
      Be = _require_Lexical.createCommand("REMOVE_LIST_COMMAND");
    function Ke(e) {
      if (!e.isCollapsed()) return null;
      var t = e.anchor;
      if (0 !== t.offset) return null;
      var n = t.getNode();
      for (; !le(n); ) {
        if (null !== n.getPreviousSibling()) return null;
        var _e46 = n.getParent();
        if (null === _e46) return null;
        n = _e46;
      }
      return n;
    }
    function He(e, t, n, r) {
      (e.getTextStyle() !== r && e.setTextStyle(r),
        e.getTextFormat() !== n && e.setTextFormat(n),
        !t ||
          (t.getTextFormat() === n && t.getTextStyle() === r) ||
          t.setTextFormat(n).setTextStyle(r));
    }
    function We(e, n) {
      var _require_Lexical;
      return (_require_Lexical = require("Lexical")).mergeRegister(
        e.registerCommand(
          we,
          function () {
            return (p("number"), !0);
          },
          _require_Lexical.COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          Re,
          function (e) {
            var n = e.listNodeKey,
              r = e.newStart,
              i = require("Lexical").$getNodeByKey(n);
            return (
              !!J(i) &&
              ("number" === i.getListType() && (i.setStart(r), L(i)), !0)
            );
          },
          _require_Lexical.COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          De,
          function () {
            return (p("bullet"), !0);
          },
          _require_Lexical.COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          Be,
          function () {
            return (x(), !0);
          },
          _require_Lexical.COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          _require_Lexical.INSERT_PARAGRAPH_COMMAND,
          function () {
            return A(!(!n || !n.restoreNumbering));
          },
          _require_Lexical.COMMAND_PRIORITY_LOW,
        ),
        e.registerCommand(
          _require_Lexical.KEY_BACKSPACE_COMMAND,
          function (e) {
            var n = require("Lexical").$getSelection();
            if (!require("Lexical").$isRangeSelection(n)) return !1;
            var r = Ke(n);
            return null !== r && r.collapseAtStart(n)
              ? (e.preventDefault(), !0)
              : !!(function (e) {
                  if (!e.isCollapsed() || 0 !== e.anchor.offset) return !1;
                  var t = e.anchor.getNode();
                  for (; null !== t; ) {
                    var _e47 = t.getParent();
                    if (ue(_e47)) return he(t.getPreviousSibling());
                    if (null !== t.getPreviousSibling()) return !1;
                    t = _e47;
                  }
                  return !1;
                })(n) && (n.deleteCharacter(!0), e.preventDefault(), !0);
          },
          _require_Lexical.COMMAND_PRIORITY_BEFORE_EDITOR,
        ),
        e.registerCommand(
          _require_Lexical.DELETE_CHARACTER_COMMAND,
          function (n, r) {
            if (!n || r !== e) return !1;
            var i = require("Lexical").$getSelection();
            if (!require("Lexical").$isRangeSelection(i)) return !1;
            var o = Ke(i);
            return null !== o && o.collapseAtStart(i);
          },
          _require_Lexical.COMMAND_PRIORITY_BEFORE_LOW,
        ),
        e.registerNodeTransform(_Q2, function (e) {
          var n = fe(e),
            r = (n || e).getFirstChild();
          if (require("Lexical").$isTextNode(r))
            He(e, n, r.getFormat(), r.getStyle());
          else if (null === r) {
            var _r23 = require("Lexical").$getSelection();
            require("Lexical").$isRangeSelection(_r23) &&
              _r23.isCollapsed() &&
              (e.is(_r23.anchor.getNode()) || _r23.anchor.getNode().is(n)) &&
              He(e, n, _r23.format, _r23.style);
          }
        }),
        e.registerNodeTransform(_require_Lexical.TextNode, function (e) {
          var t = e.getParent(),
            n = he(t) ? t.getParent() : t;
          if (null !== t && !t.is(n) && le(n) && e.is(t.getFirstChild())) {
            var _t29 = e.getStyle(),
              _r24 = e.getFormat();
            (_t29 === n.getTextStyle() && _r24 === n.getTextFormat()) ||
              n.setTextStyle(_t29).setTextFormat(_r24);
          } else if (le(n) && e.is(n.getFirstChild())) {
            var _t30 = e.getStyle(),
              _r25 = e.getFormat();
            (_t30 === n.getTextStyle() && _r25 === n.getTextFormat()) ||
              n.setTextStyle(_t30).setTextFormat(_r25);
          }
        }),
      );
    }
    function ze(e) {
      var n = function n(e) {
        var n = e.getParent();
        if (J(e.getFirstChild()) || !J(n)) return;
        var r = require("Lexical").$findMatchingParent(e, function (e) {
          return le(e) && J(e.getParent()) && le(e.getPreviousSibling());
        });
        if (null === r && e.getIndent() > 0) e.setIndent(0);
        else if (le(r)) {
          var _t31 = r.getPreviousSibling();
          if (le(_t31)) {
            var _r26 = (function (e) {
                var t = e,
                  n = t.getFirstChild();
                for (; J(n); ) {
                  var _e48 = n.getLastChild();
                  if (!le(_e48)) break;
                  ((t = _e48), (n = t.getFirstChild()));
                }
                return t;
              })(_t31),
              _i18 = _r26.getParent();
            if (J(_i18)) {
              var _t32 = s(_i18);
              _t32 + 1 < s(n) && e.setIndent(_t32);
            }
          }
        }
      };
      return e.registerNodeTransform(_V, function (e) {
        var t = [e];
        for (; t.length > 0; ) {
          var _e49 = t.shift();
          if (J(_e49))
            for (var _r27 of _e49.getChildren())
              if (le(_r27)) {
                n(_r27);
                var _e50 = _r27.getFirstChild();
                J(_e50) && t.push(_e50);
              }
        }
      });
    }
    var Ye = {
        build: function build(e, t, n) {
          return require("LexicalExtensionNamedSignals").namedSignals(t);
        },
        config: { hasStrictIndent: !1, shouldPreserveNumbering: !1 },
        dependencies: [
          _require_LexicalHtml.CoreImportExtension,
          [_require_LexicalHtml.DOMImportExtension, { rules: Fe }],
        ],
        name: "@lexical/list/List",
        nodes: function nodes() {
          return [_V, _Q2];
        },
        register: function register(e, r, i) {
          var o = i.getOutput();
          return require("Lexical").mergeRegister(
            require("LexicalExtensionSignals").effect(function () {
              return We(e, {
                restoreNumbering: o.shouldPreserveNumbering.value,
              });
            }),
            require("LexicalExtensionSignals").effect(function () {
              return o.hasStrictIndent.value ? ze(e) : void 0;
            }),
          );
        },
      },
      Ue = {
        build: function build(e, t) {
          return require("LexicalExtensionNamedSignals").namedSignals(t);
        },
        config: { disableTakeFocusOnClick: !1 },
        dependencies: [Ye],
        name: "@lexical/list/CheckList",
        register: function register(e, t, n) {
          return ye(e, n.getOutput());
        },
      },
      Ve = _require_Lexical.createCommand(
        "INSERT_PARAGRAPH_IN_LIST_ITEM_COMMAND",
      ),
      qe = {
        dependencies: [Ye],
        name: "@lexical/list/ListItemBlocks",
        nodes: function nodes() {
          return [
            {
              replace: _Q2,
              with: function _with(e) {
                return (function (e) {
                  return new _Ae(e.__value, e.__checked);
                })(e);
              },
              withKlass: _Ae,
            },
          ];
        },
        register: function register(e) {
          return require("Lexical").mergeRegister(
            (function (e) {
              return e.registerMutationListener(
                _Q2,
                function (n) {
                  var r = e.read("latest", function () {
                    var e = new Map();
                    for (var _ref15 of n) {
                      var _r28 = _ref15[0];
                      var _i19 = _ref15[1];
                      {
                        var _n34 =
                            "destroyed" === _i19
                              ? null
                              : require("Lexical").$getNodeByKey(_r28),
                          _o17 = require("Lexical").$isElementNode(_n34)
                            ? _n34.getFirstChild()
                            : null;
                        null !== _o17 && e.set(_r28, _o17.getKey());
                      }
                    }
                    return e;
                  });
                  for (var _ref17 of r) {
                    var _t33 = _ref17[0];
                    var _n35 = _ref17[1];
                    {
                      var _r29 = e.getElementByKey(_t33),
                        _i20 = null === _r29 ? null : ge(_r29),
                        _o18 = null === _i20 ? null : _i20.nextElementSibling;
                      if (null === _i20 || null === _o18) continue;
                      var _s0 =
                        "lexical-list-item-head-" + e.getKey() + "-" + _n35;
                      (_o18.id !== _s0 && (_o18.id = _s0),
                        _i20.getAttribute("aria-labelledby") !== _s0 &&
                          _i20.setAttribute("aria-labelledby", _s0));
                    }
                  }
                },
                { skipInitialization: !1 },
              );
            })(e),
            (function (e) {
              return e.registerCommand(
                require("Lexical").FORMAT_ELEMENT_COMMAND,
                function (e) {
                  var n = require("Lexical").$getSelection();
                  if (
                    !require("Lexical").$isRangeSelection(n) &&
                    !require("Lexical").$isNodeSelection(n)
                  )
                    return !1;
                  for (var _r30 of n.getNodes()) {
                    var _n36 = require("Lexical").$findMatchingParent(
                      _r30,
                      function (e) {
                        return (
                          require("Lexical").$isElementNode(e) && !e.isInline()
                        );
                      },
                    );
                    he(_n36) && _n36.getParentOrThrow().setFormat(e);
                  }
                  return !1;
                },
                require("Lexical").COMMAND_PRIORITY_LOW,
              );
            })(e),
            e.registerCommand(
              Ve,
              function (n, r) {
                return (
                  r === e &&
                  (function () {
                    var e = require("Lexical").$getSelection();
                    if (
                      !require("Lexical").$isRangeSelection(e) ||
                      !e.isCollapsed()
                    )
                      return !1;
                    var n = e.anchor.getNode().getTopLevelElement();
                    return (
                      !(
                        !require("Lexical").$isParagraphNode(n) ||
                        !ue(n.getParent())
                      ) &&
                      (require("Lexical").$hasUpdateTag(
                        require("Lexical").HISTORY_MERGE_TAG,
                      ) ||
                        require("Lexical").$addUpdateTag(
                          require("Lexical").HISTORY_PUSH_TAG,
                        ),
                      n.insertNewAfter(e, !1).selectStart(),
                      !0)
                    );
                  })()
                );
              },
              require("Lexical").COMMAND_PRIORITY_LOW,
            ),
          );
        },
      },
      je = /^MsoListParagraph(CxSp(First|Middle|Last))?$/,
      Ge = /^[A-Za-z0-9]+[.)]/,
      Je = /Microsoft Word/i,
      Xe = "data-mso-list";
    function Ze(e) {
      var t = (e.getAttribute(Xe) || "").match(/level(\d+)/);
      return t ? parseInt(t[1], 10) : 1;
    }
    function Qe(e) {
      return e.querySelector("span[" + Xe + '="Ignore"]');
    }
    function et(e) {
      var t = Qe(e);
      return t ? (t.textContent || "").trim() : "";
    }
    function tt(e) {
      return Ge.test(e) ? "number" : "bullet";
    }
    function nt(e) {
      var t = Qe(e);
      if (!t) return;
      var n = t;
      for (
        ;
        n.parentElement &&
        n.parentElement !== e &&
        "SPAN" === n.parentElement.nodeName;
      )
        n = n.parentElement;
      n.remove();
    }
    function rt(e) {
      return require("Lexical").isHTMLElement(e) && je.test(e.className);
    }
    function it(e, t) {
      var n = G(tt(t[0].marker)),
        r = [{ level: t[0].level, list: n }];
      for (var _n37 of t) {
        for (; r.length > 1 && r[r.length - 1].level > _n37.level; ) r.pop();
        if (_n37.level > r[r.length - 1].level) {
          var _e51 = G(tt(_n37.marker));
          (r[r.length - 1].list.append(re().append(_e51)),
            r.push({ level: _n37.level, list: _e51 }));
        }
        (nt(_n37.el),
          r[r.length - 1].list.append(
            re().splice(
              0,
              0,
              e.$importChildren(_n37.el, {
                schema: require("LexicalHtml").InlineSchema,
              }),
            ),
          ));
      }
      return n;
    }
    var ot = _require_LexicalHtml.createImportState(
        "@lexical/list/word-consumed-list-items",
        function () {
          return null;
        },
      ),
      st = {
        $import: function $import(e, t) {
          var n = e.session.get(ot);
          if (
            (null === n && ((n = new WeakSet()), e.session.set(ot, n)),
            n.has(t))
          )
            return [];
          var r = [];
          var i = t;
          for (
            ;
            i &&
            rt(i) &&
            (n.add(i),
            r.push({ el: i, level: Ze(i), marker: et(i) }),
            !i.classList.contains("MsoListParagraphCxSpLast") &&
              "MsoListParagraph" !== i.className);
          )
            i = i.nextElementSibling;
          return [it(e, r)];
        },
        match: _require_LexicalHtml.sel
          .tag("p")
          .classAny(
            "MsoListParagraph",
            "MsoListParagraphCxSpFirst",
            "MsoListParagraphCxSpMiddle",
            "MsoListParagraphCxSpLast",
          ),
        name: "@lexical/list/word-list-paragraph",
      },
      lt = {
        $import: function $import() {
          return [];
        },
        match: _require_LexicalHtml.sel.tag("o:p"),
        name: "@lexical/list/word-o-p",
      },
      at = _require_LexicalHtml.defineOverlayRules([lt, st]),
      ct = {
        dependencies: [
          Ye,
          [
            _require_LexicalHtml.DOMImportExtension,
            {
              preprocess: [
                function (e, n, r) {
                  var o = e.querySelector('meta[name="Generator"]');
                  if (o && Je.test(o.getAttribute("content") || "")) {
                    for (var _n38 of Array.from(
                      e.querySelectorAll('[style*="mso-list"]'),
                    )) {
                      var _e52 = require("Lexical").getStyleObjectFromCSS(
                        _n38.getAttribute("style") || "",
                      )["mso-list"];
                      _e52 && _n38.setAttribute(Xe, _e52);
                    }
                    n.session.update(
                      require("LexicalHtml").ImportOverlays,
                      function (e) {
                        return [].concat(Array.from(e), [at]);
                      },
                    );
                  }
                  r();
                },
              ],
            },
          ],
        ],
        name: "@lexical/list/WordListImport",
      };
    ((exports.$createListItemNode = re),
      (exports.$createListNode = G),
      (exports.$getListDepth = s),
      (exports.$getListItemHead = fe),
      (exports.$getTaskListItemChecked = ie),
      (exports.$handleListInsertParagraph = A),
      (exports.$insertList = p),
      (exports.$isBlockListItemNode = ue),
      (exports.$isListItemContinuation = W),
      (exports.$isListItemHead = he),
      (exports.$isListItemNode = le),
      (exports.$isListNode = J),
      (exports.$removeList = x),
      (exports.$setTaskListItemChecked = se),
      (exports.BlockListItemNode = _Ae),
      (exports.CheckListExtension = Ue),
      (exports.INSERT_CHECK_LIST_COMMAND = Ne),
      (exports.INSERT_ORDERED_LIST_COMMAND = we),
      (exports.INSERT_PARAGRAPH_IN_LIST_ITEM_COMMAND = Ve),
      (exports.INSERT_UNORDERED_LIST_COMMAND = De),
      (exports.ListExtension = Ye),
      (exports.ListImportRules = Fe),
      (exports.ListItemBlocksExtension = qe),
      (exports.ListItemNode = _Q2),
      (exports.ListNode = _V),
      (exports.ListSchema = Me),
      (exports.REMOVE_LIST_COMMAND = Be),
      (exports.UPDATE_LIST_START_COMMAND = Re),
      (exports.WordListImportExtension = ct),
      (exports.registerCheckList = ye),
      (exports.registerList = We),
      (exports.registerListStrictIndentTransform = ze));
  },
  null,
);
