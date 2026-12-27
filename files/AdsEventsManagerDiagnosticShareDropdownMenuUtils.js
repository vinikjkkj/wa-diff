__d(
  "AdsEventsManagerDiagnosticShareDropdownMenuUtils",
  [
    "AdsEventsManagerDiagnosticShareDropdownEntrypoint",
    "AdsEventsManagerDiagnosticsAssets",
    "Clipboard",
    "FBLogger",
    "JSResourceForInteraction",
    "Turndown",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("JSResourceForInteraction")("html2canvas").__setRef(
        "AdsEventsManagerDiagnosticShareDropdownMenuUtils",
      ),
      s = "diagnostic_error_report",
      u = "capi_onboarding_instructions",
      c = "pixel_onboarding_instructions",
      d =
        "div.x1gzqxud.xjwep3j.x1t39747.x1wcsgtt.x1pczhz8.x1xp1s0c.x5yr21d.x78zum5.xdt5ytf.xqui1pq.x1q541hq",
      m =
        "div.x1tped1n.x1epp0md.x1ogwrql.x10bpwj5.x1obq294.x5a5i1n.xde0f50.x15x8krk.x178xt8z.x1lun4ml.xso031l.xpilrb4.x7x2wbe.xh8yej3",
      p = "div._8rgy",
      _ = "diagnostic-screenshot-clone-root",
      f = {
        background: "white",
        height: "auto",
        left: "0",
        maxWidth: "630px",
        position: "fixed",
        top: "0",
        zIndex: -1,
      };
    function g(e) {
      var t = e.querySelectorAll('button, [role="button"]'),
        n = e.querySelectorAll(".GeoPrivateIcon__styles.root");
      (t.forEach(function (e) {
        e.parentNode && e.parentNode.removeChild(e);
      }),
        n.forEach(function (e) {
          e.parentNode && e.parentNode.removeChild(e);
        }));
    }
    function h(e) {
      return e ===
        r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").S2S_SETUP_FLOW
        ? p
        : e ===
            r("AdsEventsManagerDiagnosticShareDropdownEntrypoint")
              .CAPI_ONBOARDING
          ? m
          : d;
    }
    function y(e) {
      e === void 0 &&
        (e = r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").DEFAULT);
      var t = h(e),
        n = document.querySelector(t);
      if (!n) return null;
      var o = document.createElement("div");
      ((o.id = _),
        (o.style.background = f.background),
        (o.style.height = f.height),
        (o.style.left = f.left),
        (o.style.position = f.position),
        (o.style.top = f.top),
        (o.style.width = f.maxWidth),
        (o.style.zIndex = String(f.zIndex)));
      var a = n.cloneNode(!0);
      if (!(a instanceof HTMLElement)) return null;
      var i = a.querySelectorAll('button, [role="button"]'),
        l = a.querySelectorAll(".GeoPrivateIcon__styles.root");
      return (
        i.forEach(function (e) {
          e.style.display = "none";
        }),
        l.forEach(function (e) {
          (r("vulture")("W81N9a6KNVdYkjqr8D4Hv6bPGBY="),
            (e.style.display = "none"));
        }),
        o.appendChild(a),
        document.body && document.body.appendChild(o),
        a
      );
    }
    function C() {
      var e = document.getElementById(_);
      e && document.body && document.body.removeChild(e);
    }
    var b = async function (n, o) {
      (n === void 0 && (n = {}),
        o === void 0 &&
          (o = r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").DEFAULT));
      var t = y(o);
      if (!t) return null;
      t instanceof HTMLElement &&
        ((t.style.border = "3px solid #808080"),
        (t.style.boxSizing = "border-box"));
      var a = {
          allowTaint: !0,
          backgroundColor: "#ffffff",
          onclone: function (t, n) {
            if (n) {
              ((n.style.overflow = "visible"),
                (n.style.maxHeight = "none"),
                (n.style.height = "auto"));
              var e = n.querySelectorAll("*");
              e.forEach(function (e) {
                e instanceof HTMLElement &&
                  ((e.style.overflow = "visible"),
                  (e.style.maxHeight = "none"));
              });
            }
          },
          scale: 2,
          useCORS: !0,
        },
        i = babelHelpers.extends({}, a, n);
      try {
        var l = await e.load(),
          s = await l(t, i);
        return s;
      } finally {
        C();
      }
    };
    function v(e) {
      var t = Array.from(e.querySelectorAll("a")).map(function (e) {
          var t;
          return {
            href: e.getAttribute("href") || "",
            text: ((t = e.textContent) == null ? void 0 : t.trim()) || "",
          };
        }),
        n = [],
        r = new Set();
      return (
        t.forEach(function (e) {
          var t = e.text;
          r.has(t) || (r.add(t), n.push({ href: e.href, text: t }));
        }),
        n
      );
    }
    var S = function (t) {
        t === void 0 &&
          (t = r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").DEFAULT);
        var e = y(t);
        if (e) {
          g(e);
          var n = v(e),
            a = L(),
            i = a.turndownService,
            l = i.turndown(e.innerHTML);
          ((l = l
            .replace(/\\_/g, "_")
            .replace(/(\d+)\\\.(\s)/g, "$1.$2")
            .replace(
              /(\d+\.\s\S+)(\d+\.)/g,
              `$1
$2`,
            )
            .replace(/^@media[^}]*}[^}]*}\s*/, "")),
            t ===
              r("AdsEventsManagerDiagnosticShareDropdownEntrypoint")
                .CAPI_ONBOARDING &&
              n.length > 0 &&
              ((l += `


--- Links ---
`),
              n.forEach(function (e) {
                l +=
                  "\u2022 " +
                  e.text +
                  ": " +
                  e.href +
                  `
`;
              })),
            C(),
            navigator.clipboard
              ? navigator.clipboard.writeText(l).catch(function (e) {
                  (r("FBLogger")("ads_signals").warn(
                    "Failed to copy markdown to clipboard, falling back to execCommand",
                  ),
                    o("Clipboard").copy(l));
                })
              : o("Clipboard").copy(l));
        }
      },
      R = function (t) {
        t === void 0 &&
          (t = r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").DEFAULT);
        var e = h(t),
          n = document.querySelector(e);
        if (n) {
          var a = n.cloneNode(!0);
          if (a instanceof HTMLElement) {
            var i = a.querySelectorAll('button, [role="button"]'),
              l = a.querySelectorAll(".GeoPrivateIcon__styles.root");
            (i.forEach(function (e) {
              e.style.display = "none";
            }),
              l.forEach(function (e) {
                e.style.display = "none";
              }));
            var s = document.createElement("div");
            ((s.id = _),
              (s.style.background = f.background),
              (s.style.height = f.height),
              (s.style.left = f.left),
              (s.style.position = f.position),
              (s.style.top = f.top),
              (s.style.width = f.maxWidth),
              (s.style.zIndex = String(f.zIndex)),
              s.appendChild(a),
              document.body &&
                (document.body.appendChild(s),
                o("Clipboard").copyDOM(a),
                document.body.removeChild(s)));
          }
        }
      };
    function L() {
      var e = new (r("Turndown"))({
        br: `
`,
        codeBlockStyle: "fenced",
        headingStyle: "atx",
      });
      return (
        e.addRule("headers", {
          filter: function (t) {
            var e = ["h1", "h2", "h3", "h4", "h5", "h6"].includes(
                t.nodeName.toLowerCase(),
              ),
              n = t.className || "",
              r =
                typeof n == "string" &&
                (n.includes("header") || n.includes("heading"));
            return e || r;
          },
          replacement: function (t) {
            var e = t.replace(/^\*+|\*+$|^_+|_+$|^~+|~+$/g, "").trim();
            return (
              "[" +
              e +
              `]

`
            );
          },
        }),
        e.addRule("bold", {
          filter: ["strong", "b"],
          replacement: function (t) {
            return t;
          },
        }),
        e.addRule("italic", {
          filter: ["em", "i"],
          replacement: function (t) {
            return t;
          },
        }),
        e.addRule("strikethrough", {
          filter: ["del", "s"],
          replacement: function (t) {
            return t;
          },
        }),
        e.addRule("tables", {
          filter: ["table"],
          replacement: function (t, n) {
            var e = Array.from(n.querySelectorAll("th")).map(function (e) {
                var t;
                return ((t = e.textContent) == null ? void 0 : t.trim()) || "";
              }),
              r = Array.from(n.querySelectorAll("tbody tr")).map(function (e) {
                return Array.from(e.querySelectorAll("td")).map(function (e) {
                  var t;
                  return (
                    ((t = e.textContent) == null ? void 0 : t.trim()) || ""
                  );
                });
              }),
              o = "";
            return (
              e.length > 0 &&
                ((o +=
                  "[" +
                  e.join(" | ") +
                  `]
`),
                (o +=
                  "-".repeat(Math.max(20, e.join(" | ").length)) +
                  `
`)),
              r.forEach(function (e) {
                o +=
                  e.join(" | ") +
                  `
`;
              }),
              `
` +
                o +
                `
`
            );
          },
        }),
        e.addRule("orderedList", {
          filter: ["ol"],
          replacement: function (n, r) {
            for (
              var t = r.querySelectorAll("li"),
                o = `
`,
                a = 1,
                i = function () {
                  var n = t[l],
                    r = n.querySelectorAll("ol, ul");
                  r.forEach(function (e) {
                    e.parentNode === n && n.removeChild(e);
                  });
                  var i = e.turndown(n.innerHTML).trim();
                  ((o +=
                    a +
                    l +
                    ". " +
                    i +
                    `
`),
                    r.forEach(function (t) {
                      var n = e.turndown(t.outerHTML);
                      o +=
                        n
                          .split(
                            `
`,
                          )
                          .map(function (e) {
                            return "   " + e;
                          }).join(`
`) +
                        `
`;
                    }));
                },
                l = 0;
              l < t.length;
              l++
            )
              i();
            return (
              o +
              `
`
            );
          },
        }),
        e.addRule("unorderedList", {
          filter: ["ul"],
          replacement: function (n, r) {
            for (
              var t = r.querySelectorAll("li"),
                o = `
`,
                a = function () {
                  var n = t[i],
                    r = n.querySelectorAll("ol, ul");
                  r.forEach(function (e) {
                    e.parentNode === n && n.removeChild(e);
                  });
                  var a = e.turndown(n.innerHTML).trim();
                  ((o +=
                    "* " +
                    a +
                    `
`),
                    r.forEach(function (t) {
                      var n = e.turndown(t.outerHTML);
                      o +=
                        n
                          .split(
                            `
`,
                          )
                          .map(function (e) {
                            return "   " + e;
                          }).join(`
`) +
                        `
`;
                    }));
                },
                i = 0;
              i < t.length;
              i++
            )
              a();
            return (
              o +
              `
`
            );
          },
        }),
        e.addRule("blockquote", {
          filter: ["blockquote"],
          replacement: function (t) {
            return (
              t +
              `

`
            );
          },
        }),
        e.addRule("links", {
          filter: "a",
          replacement: function (t, n) {
            var e = (n instanceof Element && n.getAttribute("href")) || "";
            return " " + t + " [" + e.replace(/\\/g, "/") + "] ";
          },
        }),
        { turndownService: e }
      );
    }
    function E() {
      var e = new (r("Turndown"))({
          codeBlockStyle: "fenced",
          headingStyle: "atx",
        }),
        t = new WeakSet();
      return (
        e.addRule("headers", {
          filter: function (n) {
            var e = ["h1", "h2", "h3", "h4", "h5", "h6"].includes(
                n.nodeName.toLowerCase(),
              ),
              r = n.className || "",
              o =
                typeof r == "string" &&
                (r.includes("header") || r.includes("heading")),
              a = e || o;
            return (a && t.add(n), a);
          },
          replacement: function (t) {
            var e = t.replace(/^\*+|\*+$/g, "");
            return "*" + e + "*";
          },
        }),
        e.addRule("tables", {
          filter: ["table"],
          replacement: function (t, n) {
            var e = Array.from(n.querySelectorAll("th")).map(function (e) {
                var t;
                return ((t = e.textContent) == null ? void 0 : t.trim()) || "";
              }),
              r = Array.from(n.querySelectorAll("tbody tr")).map(function (e) {
                return Array.from(e.querySelectorAll("td")).map(function (e) {
                  var t;
                  return (
                    ((t = e.textContent) == null ? void 0 : t.trim()) || ""
                  );
                });
              }),
              o = "";
            return (
              e.length > 0 &&
                (o +=
                  "*" +
                  e.join("* | *") +
                  `*
`),
              e.length > 0 &&
                (o +=
                  "-".repeat(e.join(" | ").length) +
                  `
`),
              r.forEach(function (e) {
                o +=
                  e.join(" | ") +
                  `
`;
              }),
              o
            );
          },
        }),
        e.addRule("bold", {
          filter: function (n) {
            return (
              (n.nodeName.toLowerCase() === "strong" ||
                n.nodeName.toLowerCase() === "b") &&
              !t.has(n)
            );
          },
          replacement: function (t) {
            return "*" + t + "*";
          },
        }),
        e.addRule("italic", {
          filter: ["em", "i"],
          replacement: function (t) {
            return "_" + t + "_";
          },
        }),
        e.addRule("strikethrough", {
          filter: ["del", "s"],
          replacement: function (t) {
            return "~" + t + "~";
          },
        }),
        e.addRule("code", {
          filter: ["code"],
          replacement: function (t) {
            return "`" + t + "`";
          },
        }),
        e.addRule("blockquote", {
          filter: ["blockquote"],
          replacement: function (t) {
            return (
              ">" +
              t.trim().replace(
                /\n/g,
                `
>`,
              )
            );
          },
        }),
        e.addRule("links", {
          filter: "a",
          replacement: function (t, n) {
            var e = (n instanceof Element && n.getAttribute("href")) || "";
            return " [" + t + "](" + e.replace(/\\/g, "/") + ") ";
          },
        }),
        e.addRule("pre", {
          filter: ["pre"],
          replacement: function (t) {
            return "```\n" + t + "\n```";
          },
        }),
        e.addRule("orderedList", {
          filter: ["ol"],
          replacement: function (n, r) {
            for (
              var t = r.querySelectorAll("li"),
                o = `
`,
                a = 1,
                i = function () {
                  var n = t[l],
                    r = n.querySelectorAll("ol, ul");
                  r.forEach(function (e) {
                    e.parentNode === n && n.removeChild(e);
                  });
                  var i = e.turndown(n.innerHTML).trim();
                  ((o +=
                    a +
                    l +
                    ". " +
                    i +
                    `
`),
                    r.forEach(function (t) {
                      var n = e.turndown(t.outerHTML);
                      o +=
                        n
                          .split(
                            `
`,
                          )
                          .map(function (e) {
                            return "   " + e;
                          }).join(`
`) +
                        `
`;
                    }));
                },
                l = 0;
              l < t.length;
              l++
            )
              i();
            return (
              o +
              `
`
            );
          },
        }),
        e.addRule("unorderedList", {
          filter: ["ul"],
          replacement: function (n, r) {
            for (
              var t = r.querySelectorAll("li"),
                o = `
`,
                a = function () {
                  var n = t[i],
                    r = n.querySelectorAll("ol, ul");
                  r.forEach(function (e) {
                    e.parentNode === n && n.removeChild(e);
                  });
                  var a = e.turndown(n.innerHTML).trim();
                  ((o +=
                    "* " +
                    a +
                    `
`),
                    r.forEach(function (t) {
                      var n = e.turndown(t.outerHTML);
                      o +=
                        n
                          .split(
                            `
`,
                          )
                          .map(function (e) {
                            return "   " + e;
                          }).join(`
`) +
                        `
`;
                    }));
                },
                i = 0;
              i < t.length;
              i++
            )
              a();
            return (
              o +
              `
`
            );
          },
        }),
        { processedAsHeader: t, turndownService: e }
      );
    }
    var k = function (t) {
      t === void 0 &&
        (t = r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").DEFAULT);
      var e = y(t);
      if (e) {
        g(e);
        var n = v(e),
          a = E(),
          i = a.turndownService,
          l = i.turndown(e.innerHTML);
        ((l = l
          .replace(/\\_/g, "_")
          .replace(/(\d+)\\\.(\s)/g, "$1.$2")
          .replace(
            /(\d+\.\s\S+)(\d+\.)/g,
            `$1
$2`,
          )
          .replace(/^@media[^}]*}[^}]*}\s*/, "")),
          t ===
            r("AdsEventsManagerDiagnosticShareDropdownEntrypoint")
              .CAPI_ONBOARDING &&
            n.length > 0 &&
            ((l += `


--- Links ---
`),
            n.forEach(function (e) {
              l +=
                "\u2022 <" +
                e.href +
                "| " +
                e.text +
                `>
`;
            })),
          C(),
          navigator.clipboard
            ? navigator.clipboard.writeText(l).catch(function (e) {
                (r("FBLogger")("ads_signals").warn(
                  "Failed to copy markdown to clipboard, falling back to execCommand",
                ),
                  o("Clipboard").copy(l));
              })
            : o("Clipboard").copy(l));
      }
    };
    function I(e) {
      var t = document.createElement("a");
      ((t.href = e),
        (t.target = "_blank"),
        document.body &&
          (document.body.appendChild(t),
          t.click(),
          document.body.removeChild(t)));
    }
    var T = function () {
        I(o("AdsEventsManagerDiagnosticsAssets").TEAMS_DEEP_LINK_URL);
      },
      D = async function (t) {
        t === void 0 &&
          (t = r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").DEFAULT);
        var e = await b({}, t);
        return new Promise(function (t, n) {
          try {
            if (!e) return;
            e.toBlob(function (e) {
              if (e)
                if (navigator.clipboard) {
                  var r = new ClipboardItem({ "image/png": e });
                  navigator.clipboard
                    .write([r])
                    .then(function () {
                      t(!0);
                    })
                    .catch(function (e) {
                      n(e);
                    });
                } else t(!1);
            }, "image/png");
          } catch (e) {
            n(e);
          }
        });
      },
      x = function () {
        I(o("AdsEventsManagerDiagnosticsAssets").SLACK_DEEP_LINK_URL);
      };
    async function $(e, t) {
      t === void 0 &&
        (t = r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").DEFAULT);
      var n = e;
      if (!n) {
        var o = { logging: !1, removeContainer: !1 };
        n = await b(o, t);
      }
      return n;
    }
    function P(e) {
      return e ===
        r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").S2S_SETUP_FLOW
        ? c
        : e ===
            r("AdsEventsManagerDiagnosticShareDropdownEntrypoint")
              .CAPI_ONBOARDING
          ? u
          : s;
    }
    var N = async function (t, n) {
      n === void 0 &&
        (n = r("AdsEventsManagerDiagnosticShareDropdownEntrypoint").DEFAULT);
      var e = await $(t, n);
      if (!e) return !1;
      try {
        var o = e.toDataURL("image/png"),
          a = P(n),
          i = document.createElement("a");
        return (
          (i.href = o),
          (i.download = a + ".png"),
          document.body &&
            (document.body.appendChild(i),
            i.click(),
            document.body.removeChild(i)),
          !0
        );
      } catch (e) {
        return (
          r("FBLogger")("ads_events_manager").warn(
            "Failed to download screenshot",
          ),
          !1
        );
      }
    };
    ((l.getModalScreenshot = b),
      (l.copyAsPlainText = S),
      (l.copyHTMLToClipboardForTeams = R),
      (l.copyMarkdownToClipboardForSlack = k),
      (l.openTeams = T),
      (l.copyScreenshotToClipboard = D),
      (l.openSlack = x),
      (l.downloadErrorScreenshotAsPNG = N));
  },
  98,
);
