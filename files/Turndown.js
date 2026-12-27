__d(
  "Turndown",
  [],
  function (t, n, r, o, a, i) {
    var e = null;
    window.trustedTypes &&
      window.trustedTypes.createPolicy &&
      (e = window.trustedTypes.createPolicy("turndown-unsafe", {
        createHTML: function (e) {
          return e;
        },
      }));
    function l(t) {
      return e !== null ? e.createHTML(t) : t;
    }
    a.exports = (function () {
      "use strict";
      function e(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = arguments[t];
          for (var r in n) n.hasOwnProperty(r) && (e[r] = n[r]);
        }
        return e;
      }
      function t(e, t) {
        return Array(t + 1).join(e);
      }
      function n(e) {
        return e.replace(/^\n*/, "");
      }
      function r(e) {
        for (var t = e.length; t > 0 && e[t - 1] === "\n"; ) t--;
        return e.substring(0, t);
      }
      var o = [
        "ADDRESS",
        "ARTICLE",
        "ASIDE",
        "AUDIO",
        "BLOCKQUOTE",
        "BODY",
        "CANVAS",
        "CENTER",
        "DD",
        "DIR",
        "DIV",
        "DL",
        "DT",
        "FIELDSET",
        "FIGCAPTION",
        "FIGURE",
        "FOOTER",
        "FORM",
        "FRAMESET",
        "H1",
        "H2",
        "H3",
        "H4",
        "H5",
        "H6",
        "HEADER",
        "HGROUP",
        "HR",
        "HTML",
        "ISINDEX",
        "LI",
        "MAIN",
        "MENU",
        "NAV",
        "NOFRAMES",
        "NOSCRIPT",
        "OL",
        "OUTPUT",
        "P",
        "PRE",
        "SECTION",
        "TABLE",
        "TBODY",
        "TD",
        "TFOOT",
        "TH",
        "THEAD",
        "TR",
        "UL",
      ];
      function a(e) {
        return p(e, o);
      }
      var i = [
        "AREA",
        "BASE",
        "BR",
        "COL",
        "COMMAND",
        "EMBED",
        "HR",
        "IMG",
        "INPUT",
        "KEYGEN",
        "LINK",
        "META",
        "PARAM",
        "SOURCE",
        "TRACK",
        "WBR",
      ];
      function s(e) {
        return p(e, i);
      }
      function u(e) {
        return _(e, i);
      }
      var c = [
        "A",
        "TABLE",
        "THEAD",
        "TBODY",
        "TFOOT",
        "TH",
        "TD",
        "IFRAME",
        "SCRIPT",
        "AUDIO",
        "VIDEO",
      ];
      function d(e) {
        return p(e, c);
      }
      function m(e) {
        return _(e, c);
      }
      function p(e, t) {
        return t.indexOf(e.nodeName) >= 0;
      }
      function _(e, t) {
        return (
          e.getElementsByTagName &&
          t.some(function (t) {
            return e.getElementsByTagName(t).length;
          })
        );
      }
      var f = {};
      ((f.paragraph = {
        filter: "p",
        replacement: function (e) {
          return "\n\n" + e + "\n\n";
        },
      }),
        (f.lineBreak = {
          filter: "br",
          replacement: function (e, t, n) {
            return n.br + "\n";
          },
        }),
        (f.heading = {
          filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
          replacement: function (e, n, r) {
            var o = Number(n.nodeName.charAt(1));
            if (r.headingStyle === "setext" && o < 3) {
              var a = t(o === 1 ? "=" : "-", e.length);
              return "\n\n" + e + "\n" + a + "\n\n";
            } else return "\n\n" + t("#", o) + " " + e + "\n\n";
          },
        }),
        (f.blockquote = {
          filter: "blockquote",
          replacement: function (e) {
            return (
              (e = e.replace(/^\n+|\n+$/g, "")),
              (e = e.replace(/^/gm, "> ")),
              "\n\n" + e + "\n\n"
            );
          },
        }),
        (f.list = {
          filter: ["ul", "ol"],
          replacement: function (e, t) {
            var n = t.parentNode;
            return n.nodeName === "LI" && n.lastElementChild === t
              ? "\n" + e
              : "\n\n" + e + "\n\n";
          },
        }),
        (f.listItem = {
          filter: "li",
          replacement: function (e, t, n) {
            e = e
              .replace(/^\n+/, "")
              .replace(/\n+$/, "\n")
              .replace(/\n/gm, "\n    ");
            var r = n.bulletListMarker + "   ",
              o = t.parentNode;
            if (o.nodeName === "OL") {
              var a = o.getAttribute("start"),
                i = Array.prototype.indexOf.call(o.children, t);
              r = (a ? Number(a) + i : i + 1) + ".  ";
            }
            return r + e + (t.nextSibling && !/\n$/.test(e) ? "\n" : "");
          },
        }),
        (f.indentedCodeBlock = {
          filter: function (e, t) {
            return (
              t.codeBlockStyle === "indented" &&
              e.nodeName === "PRE" &&
              e.firstChild &&
              e.firstChild.nodeName === "CODE"
            );
          },
          replacement: function (e, t, n) {
            return (
              "\n\n    " +
              t.firstChild.textContent.replace(/\n/g, "\n    ") +
              "\n\n"
            );
          },
        }),
        (f.fencedCodeBlock = {
          filter: function (e, t) {
            return (
              t.codeBlockStyle === "fenced" &&
              e.nodeName === "PRE" &&
              e.firstChild &&
              e.firstChild.nodeName === "CODE"
            );
          },
          replacement: function (e, n, r) {
            for (
              var o = n.firstChild.getAttribute("class") || "",
                a = (o.match(/language-(\S+)/) || [null, ""])[1],
                i = n.firstChild.textContent,
                l = r.fence.charAt(0),
                s = 3,
                u = new RegExp("^" + l + "{3,}", "gm"),
                c;
              (c = u.exec(i));
            )
              c[0].length >= s && (s = c[0].length + 1);
            var d = t(l, s);
            return (
              "\n\n" + d + a + "\n" + i.replace(/\n$/, "") + "\n" + d + "\n\n"
            );
          },
        }),
        (f.horizontalRule = {
          filter: "hr",
          replacement: function (e, t, n) {
            return "\n\n" + n.hr + "\n\n";
          },
        }),
        (f.inlineLink = {
          filter: function (e, t) {
            return (
              t.linkStyle === "inlined" &&
              e.nodeName === "A" &&
              e.getAttribute("href")
            );
          },
          replacement: function (e, t) {
            var n = t.getAttribute("href"),
              r = g(t.getAttribute("title"));
            return (r && (r = ' "' + r + '"'), "[" + e + "](" + n + r + ")");
          },
        }),
        (f.referenceLink = {
          filter: function (e, t) {
            return (
              t.linkStyle === "referenced" &&
              e.nodeName === "A" &&
              e.getAttribute("href")
            );
          },
          replacement: function (e, t, n) {
            var r = t.getAttribute("href"),
              o = g(t.getAttribute("title"));
            o && (o = ' "' + o + '"');
            var a, i;
            switch (n.linkReferenceStyle) {
              case "collapsed":
                ((a = "[" + e + "][]"), (i = "[" + e + "]: " + r + o));
                break;
              case "shortcut":
                ((a = "[" + e + "]"), (i = "[" + e + "]: " + r + o));
                break;
              default:
                var l = this.references.length + 1;
                ((a = "[" + e + "][" + l + "]"), (i = "[" + l + "]: " + r + o));
            }
            return (this.references.push(i), a);
          },
          references: [],
          append: function (e) {
            var t = "";
            return (
              this.references.length &&
                ((t = "\n\n" + this.references.join("\n") + "\n\n"),
                (this.references = [])),
              t
            );
          },
        }),
        (f.emphasis = {
          filter: ["em", "i"],
          replacement: function (e, t, n) {
            return e.trim() ? n.emDelimiter + e + n.emDelimiter : "";
          },
        }),
        (f.strong = {
          filter: ["strong", "b"],
          replacement: function (e, t, n) {
            return e.trim() ? n.strongDelimiter + e + n.strongDelimiter : "";
          },
        }),
        (f.code = {
          filter: function (e) {
            var t = e.previousSibling || e.nextSibling,
              n = e.parentNode.nodeName === "PRE" && !t;
            return e.nodeName === "CODE" && !n;
          },
          replacement: function (e) {
            if (!e) return "";
            e = e.replace(/\r?\n|\r/g, " ");
            for (
              var t = /^`|^ .*?[^ ].* $|`$/.test(e) ? " " : "",
                n = "`",
                r = e.match(/`+/gm) || [];
              r.indexOf(n) !== -1;
            )
              n = n + "`";
            return n + t + e + t + n;
          },
        }),
        (f.image = {
          filter: "img",
          replacement: function (e, t) {
            var n = g(t.getAttribute("alt")),
              r = t.getAttribute("src") || "",
              o = g(t.getAttribute("title")),
              a = o ? ' "' + o + '"' : "";
            return r ? "![" + n + "](" + r + a + ")" : "";
          },
        }));
      function g(e) {
        return e ? e.replace(/(\n+\s*)+/g, "\n") : "";
      }
      function h(e) {
        ((this.options = e),
          (this._keep = []),
          (this._remove = []),
          (this.blankRule = { replacement: e.blankReplacement }),
          (this.keepReplacement = e.keepReplacement),
          (this.defaultRule = { replacement: e.defaultReplacement }),
          (this.array = []));
        for (var t in e.rules) this.array.push(e.rules[t]);
      }
      h.prototype = {
        add: function (e, t) {
          this.array.unshift(t);
        },
        keep: function (e) {
          this._keep.unshift({ filter: e, replacement: this.keepReplacement });
        },
        remove: function (e) {
          this._remove.unshift({
            filter: e,
            replacement: function () {
              return "";
            },
          });
        },
        forNode: function (e) {
          if (e.isBlank) return this.blankRule;
          var t;
          return (t = y(this.array, e, this.options)) ||
            (t = y(this._keep, e, this.options)) ||
            (t = y(this._remove, e, this.options))
            ? t
            : this.defaultRule;
        },
        forEach: function (e) {
          for (var t = 0; t < this.array.length; t++) e(this.array[t], t);
        },
      };
      function y(e, t, n) {
        for (var r = 0; r < e.length; r++) {
          var o = e[r];
          if (C(o, t, n)) return o;
        }
      }
      function C(e, t, n) {
        var r = e.filter;
        if (typeof r == "string") {
          if (r === t.nodeName.toLowerCase()) return !0;
        } else if (Array.isArray(r)) {
          if (r.indexOf(t.nodeName.toLowerCase()) > -1) return !0;
        } else if (typeof r == "function") {
          if (r.call(e, t, n)) return !0;
        } else
          throw new TypeError(
            "`filter` needs to be a string, array, or function",
          );
      }
      function b(e) {
        var t = e.element,
          n = e.isBlock,
          r = e.isVoid,
          o =
            e.isPre ||
            function (e) {
              return e.nodeName === "PRE";
            };
        if (!(!t.firstChild || o(t))) {
          for (var a = null, i = !1, l = null, s = S(l, t, o); s !== t; ) {
            if (s.nodeType === 3 || s.nodeType === 4) {
              var u = s.data.replace(/[ \r\n\t]+/g, " ");
              if (
                ((!a || / $/.test(a.data)) &&
                  !i &&
                  u[0] === " " &&
                  (u = u.substr(1)),
                !u)
              ) {
                s = v(s);
                continue;
              }
              ((s.data = u), (a = s));
            } else if (s.nodeType === 1)
              n(s) || s.nodeName === "BR"
                ? (a && (a.data = a.data.replace(/ $/, "")),
                  (a = null),
                  (i = !1))
                : r(s) || o(s)
                  ? ((a = null), (i = !0))
                  : a && (i = !1);
            else {
              s = v(s);
              continue;
            }
            var c = S(l, s, o);
            ((l = s), (s = c));
          }
          a && ((a.data = a.data.replace(/ $/, "")), a.data || v(a));
        }
      }
      function v(e) {
        var t = e.nextSibling || e.parentNode;
        return (e.parentNode.removeChild(e), t);
      }
      function S(e, t, n) {
        return (e && e.parentNode === t) || n(t)
          ? t.nextSibling || t.parentNode
          : t.firstChild || t.nextSibling || t.parentNode;
      }
      var R = typeof window != "undefined" ? window : {};
      function L() {
        var e = R.DOMParser,
          t = !1;
        try {
          new e().parseFromString(l(""), "text/html") && (t = !0);
        } catch (e) {}
        return t;
      }
      function E() {
        var e = function () {};
        return (
          k()
            ? (e.prototype.parseFromString = function (e) {
                var t = new window.ActiveXObject("htmlfile");
                return (
                  (t.designMode = "on"),
                  t.open(),
                  t.write(e),
                  t.close(),
                  t
                );
              })
            : (e.prototype.parseFromString = function (e) {
                var t = document.implementation.createHTMLDocument("");
                return (t.open(), t.write(e), t.close(), t);
              }),
          e
        );
      }
      function k() {
        var e = !1;
        try {
          document.implementation.createHTMLDocument("").open();
        } catch (t) {
          window.ActiveXObject && (e = !0);
        }
        return e;
      }
      var I = L() ? R.DOMParser : E();
      function T(e, t) {
        var n;
        if (
          typeof e == "string" ||
          (typeof TrustedHTML != "undefined" && e instanceof TrustedHTML)
        ) {
          var r = x().parseFromString(
            l('<x-turndown id="turndown-root">' + e + "</x-turndown>"),
            "text/html",
          );
          n = r.getElementById("turndown-root");
        } else n = e.cloneNode(!0);
        return (
          b({
            element: n,
            isBlock: a,
            isVoid: s,
            isPre: t.preformattedCode ? $ : null,
          }),
          n
        );
      }
      var D;
      function x() {
        return ((D = D || new I()), D);
      }
      function $(e) {
        return e.nodeName === "PRE" || e.nodeName === "CODE";
      }
      function P(e, t) {
        return (
          (e.isBlock = a(e)),
          (e.isCode = e.nodeName === "CODE" || e.parentNode.isCode),
          (e.isBlank = N(e)),
          (e.flankingWhitespace = M(e, t)),
          e
        );
      }
      function N(e) {
        return !s(e) && !d(e) && /^\s*$/i.test(e.textContent) && !u(e) && !m(e);
      }
      function M(e, t) {
        if (e.isBlock || (t.preformattedCode && e.isCode))
          return { leading: "", trailing: "" };
        var n = w(e.textContent);
        return (
          n.leadingAscii && A("left", e, t) && (n.leading = n.leadingNonAscii),
          n.trailingAscii &&
            A("right", e, t) &&
            (n.trailing = n.trailingNonAscii),
          { leading: n.leading, trailing: n.trailing }
        );
      }
      function w(e) {
        var t = e.match(
          /^(([ \t\r\n]*)(\s*))(?:(?=\S)[\s\S]*\S)?((\s*?)([ \t\r\n]*))$/,
        );
        return {
          leading: t[1],
          leadingAscii: t[2],
          leadingNonAscii: t[3],
          trailing: t[4],
          trailingNonAscii: t[5],
          trailingAscii: t[6],
        };
      }
      function A(e, t, n) {
        var r, o, i;
        return (
          e === "left"
            ? ((r = t.previousSibling), (o = / $/))
            : ((r = t.nextSibling), (o = /^ /)),
          r &&
            (r.nodeType === 3
              ? (i = o.test(r.nodeValue))
              : n.preformattedCode && r.nodeName === "CODE"
                ? (i = !1)
                : r.nodeType === 1 && !a(r) && (i = o.test(r.textContent))),
          i
        );
      }
      var F = Array.prototype.reduce,
        O = [
          [/\\/g, "\\\\"],
          [/\*/g, "\\*"],
          [/^-/g, "\\-"],
          [/^\+ /g, "\\+ "],
          [/^(=+)/g, "\\$1"],
          [/^(#{1,6}) /g, "\\$1 "],
          [/`/g, "\\`"],
          [/^~~~/g, "\\~~~"],
          [/\[/g, "\\["],
          [/\]/g, "\\]"],
          [/^>/g, "\\>"],
          [/_/g, "\\_"],
          [/^(\d+)\. /g, "$1\\. "],
        ];
      function B(t) {
        if (!(this instanceof B)) return new B(t);
        var n = {
          rules: f,
          headingStyle: "setext",
          hr: "* * *",
          bulletListMarker: "*",
          codeBlockStyle: "indented",
          fence: "```",
          emDelimiter: "_",
          strongDelimiter: "**",
          linkStyle: "inlined",
          linkReferenceStyle: "full",
          br: "  ",
          preformattedCode: !1,
          blankReplacement: function (e, t) {
            return t.isBlock ? "\n\n" : "";
          },
          keepReplacement: function (e, t) {
            return t.isBlock ? "\n\n" + t.outerHTML + "\n\n" : t.outerHTML;
          },
          defaultReplacement: function (e, t) {
            return t.isBlock ? "\n\n" + e + "\n\n" : e;
          },
        };
        ((this.options = e({}, n, t)), (this.rules = new h(this.options)));
      }
      B.prototype = {
        turndown: function (e) {
          if (!H(e))
            throw new TypeError(
              e + " is not a string, or an element/document/fragment node.",
            );
          if (e === "") return "";
          var t = W.call(this, new T(e, this.options));
          return q.call(this, t);
        },
        use: function (e) {
          if (Array.isArray(e))
            for (var t = 0; t < e.length; t++) this.use(e[t]);
          else if (typeof e == "function") e(this);
          else
            throw new TypeError(
              "plugin must be a Function or an Array of Functions",
            );
          return this;
        },
        addRule: function (e, t) {
          return (this.rules.add(e, t), this);
        },
        keep: function (e) {
          return (this.rules.keep(e), this);
        },
        remove: function (e) {
          return (this.rules.remove(e), this);
        },
        escape: function (e) {
          return O.reduce(function (e, t) {
            return e.replace(t[0], t[1]);
          }, e);
        },
      };
      function W(e) {
        var t = this;
        return F.call(
          e.childNodes,
          function (e, n) {
            n = new P(n, t.options);
            var r = "";
            return (
              n.nodeType === 3
                ? (r = n.isCode ? n.nodeValue : t.escape(n.nodeValue))
                : n.nodeType === 1 && (r = U.call(t, n)),
              V(e, r)
            );
          },
          "",
        );
      }
      function q(e) {
        var t = this;
        return (
          this.rules.forEach(function (n) {
            typeof n.append == "function" && (e = V(e, n.append(t.options)));
          }),
          e.replace(/^[\t\r\n]+/, "").replace(/[\t\r\n\s]+$/, "")
        );
      }
      function U(e) {
        var t = this.rules.forNode(e),
          n = W.call(this, e),
          r = e.flankingWhitespace;
        return (
          (r.leading || r.trailing) && (n = n.trim()),
          r.leading + t.replacement(n, e, this.options) + r.trailing
        );
      }
      function V(e, t) {
        var o = r(e),
          a = n(t),
          i = Math.max(e.length - o.length, t.length - a.length),
          l = "\n\n".substring(0, i);
        return o + l + a;
      }
      function H(e) {
        return (
          e != null &&
          (typeof e == "string" ||
            (typeof TrustedHTML != "undefined" && e instanceof TrustedHTML) ||
            (e.nodeType &&
              (e.nodeType === 1 || e.nodeType === 9 || e.nodeType === 11)))
        );
      }
      return B;
    })();
  },
  null,
);
