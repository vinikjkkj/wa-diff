__d(
  "WAWebHatchJarvisRender",
  [
    "fbt",
    "WAWebHatchFrontendGating",
    "WAWebHatchJarvisMedia",
    "WAWebHatchJarvisText",
    "WAWebHatchJarvisWidgets",
    "WAWebHatchJsonReaders",
    "WAWebHatchPeerInvitationLinkText",
    "WAWebHatchPeerInvite",
    "WAWebHatchShoppingData",
    "WAWebHatchShoppingGate.react",
    "WAWebHatchUrl",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "jarvis-item:",
      u = /(?:^|\/)workspace\/podcasts\/([^/?#]+)/,
      c = "credentials_vault",
      d = "share",
      m = "https://muse.ai/",
      p = 4,
      _ = new Set(["avi", "m4v", "mov", "mp4", "webm"]),
      f = new Set(["aac", "flac", "m4a", "mp3", "oga", "ogg", "opus", "wav"]),
      g = new Map([
        ["c", "c"],
        ["cc", "cpp"],
        ["cjs", "javascript"],
        ["cpp", "cpp"],
        ["css", "css"],
        ["cxx", "cpp"],
        ["go", "go"],
        ["gql", "graphql"],
        ["graphql", "graphql"],
        ["h", "c"],
        ["hpp", "cpp"],
        ["java", "java"],
        ["js", "javascript"],
        ["jsx", "javascript"],
        ["kt", "kotlin"],
        ["kts", "kotlin"],
        ["mjs", "javascript"],
        ["php", "php"],
        ["py", "python"],
        ["rs", "rust"],
        ["sql", "sql"],
        ["swift", "swift"],
        ["ts", "typescript"],
        ["tsx", "typescript"],
      ]);
    function h(t, n, r) {
      var o = t.presentation,
        a =
          o != null
            ? P(
                o,
                t.displayText,
                t.fileMetadata,
                t.messageId,
                (r == null ? void 0 : r.readOnly) === !0,
                r == null ? void 0 : r.shoppingEnabled,
              )
            : [],
        i = [].concat(
          a.length > 0 ? a : b(t, r),
          t.inlineWidgets.flatMap($),
          Q(t.citations),
        ),
        l = new Map(),
        s = [];
      for (var u of i)
        e: {
          var c = u;
          if (
            ((typeof c == "object" && c !== null) || typeof c == "function") &&
            c.type === "markdown" &&
            "text" in c
          ) {
            var d = c.text;
            s.push(E(d));
            break e;
          }
          if (
            ((typeof c == "object" && c !== null) || typeof c == "function") &&
            c.type === "primitive" &&
            "primitive" in c
          ) {
            var m = c.primitive;
            s.push(k(m));
            break e;
          }
          if (
            ((typeof c == "object" && c !== null) || typeof c == "function") &&
            c.type === "item" &&
            "item" in c
          ) {
            var p = c.item,
              _ = I(p, r == null ? void 0 : r.codeTexts);
            if (_ != null) s.push(_);
            else {
              var f = "" + e + l.size;
              (l.set(f, D(p, r)), s.push(T(f)));
            }
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              c,
          );
        }
      return {
        items: l,
        unifiedResponse: {
          __typename: "XMSGGenAIUnifiedResponse",
          response_id: n,
          sections: s,
        },
      };
    }
    function y(e, t, n) {
      var r = e == null ? void 0 : e.presentation;
      return (
        !n &&
        e != null &&
        r != null &&
        (r.kind === "shopping_results" || r.kind === "shopping_results_v2") &&
        o("WAWebHatchShoppingData").decodeShoppingResults(
          r.data,
          e.fileMetadata,
        ).products.length > 0 &&
        o("WAWebHatchShoppingGate.react").isHatchShoppingEnabled(t)
      );
    }
    function C(e) {
      return e != null ? g.get(e.toLowerCase()) : null;
    }
    function b(e, t) {
      var n = v(e.displayText, e.fileMetadata);
      return (t == null ? void 0 : t.forForwarding) === !0 ? n : R(n);
    }
    function v(e, t) {
      var n = [],
        r = [],
        a = [],
        i = !1,
        l = function () {
          var e = r.join("\n").trim();
          (e !== "" && n.push({ text: e, type: "markdown" }), (r = []));
        },
        s = function () {
          (n.push.apply(n, W(a)), (a = []));
        };
      for (var u of e.trim().split("\n")) {
        o("WAWebHatchJarvisText").isHatchJarvisCodeFence(u) && (i = !i);
        var c = i
          ? null
          : o("WAWebHatchJarvisText").parseHatchJarvisEmbedLine(u);
        if (c != null) {
          l();
          for (var d of c) {
            var m,
              p = S(d, (m = t.get(d.url)) != null ? m : null);
            if (p.type === "media") {
              var _;
              (_ = a).push.apply(_, p.media);
            } else (s(), n.push({ item: p, type: "item" }));
          }
          continue;
        }
        (a.length > 0 && u.trim() === "") || (s(), r.push(u));
      }
      return (l(), s(), n);
    }
    function S(e, t) {
      var n,
        r,
        a = e.url.slice(
          o("WAWebHatchJarvisText").HATCH_JARVIS_SANDBOX_PREFIX.length,
        ),
        i = (n = a.split("/").pop()) != null ? n : a,
        l = o("WAWebHatchJarvisText").getHatchJarvisFileExtension(i),
        s = o("WAWebHatchJarvisText").isHatchJarvisImageExtension(l);
      return s || _.has(l)
        ? {
            media: [
              {
                embedUrl: e.url,
                file: t,
                kind: s ? "image" : "video",
                label: e.label,
              },
            ],
            type: "media",
          }
        : f.has(l)
          ? {
              embedUrl: e.url,
              file: t,
              label: e.label,
              podcast: null,
              type: "audio",
            }
          : {
              embedUrl: e.url,
              file: t,
              fileExtension: l === "" ? null : l,
              fileName: (r = t == null ? void 0 : t.filename) != null ? r : i,
              type: "file",
            };
    }
    function R(e) {
      var t = new Map();
      for (var n of e)
        if (n.type === "item" && n.item.type === "media")
          for (var r of n.item.media) {
            var a = L({
              embedUrl: r.embedUrl,
              file: r.file,
              mimeTypePrefix: "image/",
            });
            r.kind === "image" &&
              a != null &&
              !t.has(a) &&
              o("WAWebHatchJarvisMedia").getHatchJarvisMediaSource(r.file) !=
                null &&
              t.set(a, r);
          }
      var i = new Set(),
        l = e.map(function (e) {
          var n, r;
          if (e.type !== "item") return e;
          var a = e.item,
            l =
              a.type === "audio"
                ? L({
                    embedUrl: a.embedUrl,
                    file: a.file,
                    mimeTypePrefix: "audio/",
                  })
                : null;
          if (a.type !== "audio" || l == null) return e;
          var s = t.get(l);
          s != null && i.add(s);
          var u = {
            artwork: (n = s == null ? void 0 : s.file) != null ? n : null,
            title:
              (r = o("WAWebHatchJarvisWidgets").text(a.label)) != null ? r : l,
          };
          return {
            item: babelHelpers.extends({}, a, { podcast: u }),
            type: "item",
          };
        });
      return l.flatMap(function (e) {
        var t = e.type === "item" ? e.item : null;
        if ((t == null ? void 0 : t.type) !== "media") return [e];
        var n = t.media.filter(function (e) {
          return !i.has(e);
        });
        return n.length > 0
          ? [{ item: babelHelpers.extends({}, t, { media: n }), type: "item" }]
          : [];
      });
    }
    function L(e) {
      var t,
        n,
        r,
        o = e.embedUrl,
        a = e.file,
        i = e.mimeTypePrefix,
        l =
          (t = a == null ? void 0 : a.mimeType) != null
            ? t
            : a == null || (n = a.encryptedMedia) == null
              ? void 0
              : n.mimeType;
      return (l == null ? void 0 : l.toLowerCase().startsWith(i)) === !0
        ? (r = u.exec(o)) == null
          ? void 0
          : r[1]
        : null;
    }
    function E(e) {
      return {
        __typename: "GenAIUnifiedResponseSection",
        view_model: {
          __typename: "GenAISingleLayoutViewModel",
          primitive: {
            __typename: "GenAIMarkdownTextUXPrimitive",
            text: o("WAWebHatchJarvisText").toHatchJarvisWhatsAppEmphasis(e),
          },
        },
      };
    }
    function k(e) {
      return JSON.parse(
        JSON.stringify({
          __typename: "GenAIUnifiedResponseSection",
          view_model: {
            __typename: "GenAISingleLayoutViewModel",
            primitive: e,
          },
        }),
      );
    }
    function I(e, t) {
      if (e.type !== "file") return null;
      var n = C(e.fileExtension),
        r = t == null ? void 0 : t.get(e.embedUrl);
      return n == null || r == null
        ? null
        : k({
            __typename: "GenAICodeUXPrimitive",
            code_blocks: [
              { __typename: "GenAICodeBlockData", content: r, type: "DEFAULT" },
            ],
            language: n,
          });
    }
    function T(e) {
      return {
        __typename: "GenAIUnifiedResponseSection",
        view_model: {
          __typename: "GenAISingleLayoutViewModel",
          primitive: { __typename: "GenAIFilePrimitive", title: e, url: e },
        },
      };
    }
    function D(e, t) {
      return (t == null ? void 0 : t.readOnly) !== !0
        ? e
        : (function (t) {
            if (
              ((typeof t == "object" && t !== null) ||
                typeof t == "function") &&
              t.type === "buttons" &&
              "buttons" in t
            ) {
              var n = t.buttons;
              return {
                buttons: n.map(function (e) {
                  return e.url == null
                    ? babelHelpers.extends({}, e, { isDisabled: !0 })
                    : e;
                }),
                type: "buttons",
              };
            }
            if (
              ((typeof t == "object" && t !== null) ||
                typeof t == "function") &&
              t.type === "list" &&
              "fileMetadata" in t &&
              "list" in t
            ) {
              var r = t.fileMetadata,
                o = t.list;
              return {
                fileMetadata: r,
                list: babelHelpers.extends({}, o, { rows: o.rows.map(x) }),
                type: "list",
              };
            }
            if (
              ((typeof t == "object" && t !== null) ||
                typeof t == "function") &&
              t.type === "pairing_launcher" &&
              "card" in t
            ) {
              var a = t.card;
              return { card: a, isReadOnly: !0, type: "pairing_launcher" };
            }
            return e;
          })(e);
    }
    function x(e) {
      var t = e.flight;
      return t != null
        ? babelHelpers.extends({}, e, {
            flight: babelHelpers.extends({}, t, {
              bookingMessage: null,
              bookingTitle: null,
            }),
          })
        : e;
    }
    function $(e) {
      if (e.kind !== "option") return [];
      var t = B(e.data, e.id);
      return t != null ? [{ item: t, type: "item" }] : [];
    }
    function P(e, t, n, r, a, i) {
      var l = e.data;
      e: {
        if (e.kind === "shopping_results" || e.kind === "shopping_results_v2") {
          var s = o("WAWebHatchJarvisWidgets").productCards(l, n),
            u =
              !a &&
              o("WAWebHatchShoppingData").decodeShoppingResults(l, n).products
                .length > 0 &&
              (i != null
                ? i
                : o(
                    "WAWebHatchShoppingGate.react",
                  ).isHatchShoppingRenderEnabled());
          return s.length > 0 || u
            ? [
                {
                  item: {
                    fileMetadata: n,
                    products: s,
                    shoppingData: l,
                    widgetId: e.id,
                    type: "products",
                  },
                  type: "item",
                },
              ]
            : [];
        }
        if (e.kind === "generic_list") {
          var d = o("WAWebHatchJarvisWidgets").list(l);
          return d != null
            ? K(d, e.id, n)
            : q(
                U(
                  o("WAWebHatchJsonReaders").readString(l, "title"),
                  o("WAWebHatchJsonReaders").readString(l, "subtitle"),
                ),
              );
        }
        if (e.kind === "browser_task") {
          var m = o("WAWebHatchJarvisWidgets").browserTask(l);
          return m != null ? [{ primitive: m, type: "primitive" }] : [];
        }
        if (e.kind === "option") {
          var p = B(l, e.id);
          return p != null ? [{ item: p, type: "item" }] : [];
        }
        if (e.kind === "image_options") {
          var _ = o("WAWebHatchJsonReaders").readObjects(l, "images"),
            f = [],
            g = [];
          for (var h of _) {
            var y = o("WAWebHatchJarvisWidgets").text(
                o("WAWebHatchJsonReaders").readString(h, "path"),
              ),
              C = o("WAWebHatchJarvisWidgets").text(
                o("WAWebHatchJsonReaders").readString(h, "label"),
              ),
              b = y != null ? n.get(y) : null;
            y != null &&
              b != null &&
              f.push({
                embedUrl: y,
                file: b,
                kind: "image",
                label: C != null ? C : "",
              });
            var v = C != null ? C : y != null ? j(y) : null;
            v != null && g.push(v);
          }
          return [].concat(W(f), q(V(g)));
        }
        if (e.kind === "podcast") return M(l, n);
        if (e.kind === "voice_options")
          return q(
            V(
              o("WAWebHatchJsonReaders")
                .readObjects(l, "options")
                .map(function (e) {
                  return o("WAWebHatchJarvisWidgets").text(
                    o("WAWebHatchJsonReaders").readString(e, "name"),
                  );
                })
                .filter(Boolean),
            ),
          );
        if (e.kind === "avatar_share") return N(l);
        if (e.kind === "navigation")
          return q(
            U(
              o("WAWebHatchJsonReaders").readString(l, "title"),
              o("WAWebHatchJsonReaders").readString(l, "summary"),
            ),
          );
        if (e.kind === "idea_group") {
          var R = o("WAWebHatchJsonReaders").readObject(l, "navigation");
          return q(
            U(
              o("WAWebHatchJsonReaders").readString(R, "title"),
              o("WAWebHatchJsonReaders").readString(R, "summary"),
            ),
          );
        }
        if (e.kind === "local_map" || e.kind === "marketplace_map") {
          var L = o("WAWebHatchJsonReaders").readObject(l, "typed_data"),
            E = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(L, "motivation"),
            );
          return q(
            [].concat(
              E != null ? [E] : [],
              o("WAWebHatchJsonReaders")
                .readObjects(L, "elements")
                .map(H)
                .filter(Boolean),
            ),
          );
        }
        if (e.kind === "html") {
          var k,
            I = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(l, "fallback_text"),
            ),
            T = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(l, "html_file"),
            ),
            D = q(I != null ? [I] : []);
          if (
            T == null ||
            !T.startsWith(o("WAWebHatchJarvisText").HATCH_JARVIS_SANDBOX_PREFIX)
          )
            return D;
          var x = S({ label: "", url: T }, (k = n.get(T)) != null ? k : null);
          return x.type === "file"
            ? [].concat(D, [{ item: x, type: "item" }])
            : D;
        }
        if (e.kind === "space_build_completed") {
          var $ = o("WAWebHatchJarvisWidgets").spaceCard(l);
          return $ != null
            ? [{ primitive: $, type: "primitive" }]
            : q(
                U(
                  o("WAWebHatchJsonReaders").readString(l, "display_name"),
                  o("WAWebHatchJsonReaders").readString(l, "summary"),
                ),
              );
        }
        if (e.kind === "external_link") {
          var P = o("WAWebHatchJarvisWidgets").linkCard(l, t);
          return P != null
            ? [
                {
                  item: { card: P, fileMetadata: n, type: "link_card" },
                  type: "item",
                },
              ]
            : [];
        }
        if (
          e.kind === "text_with_button" ||
          e.kind === "complimentary_subscription"
        ) {
          var A = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(l, "text"),
            ),
            F = o("WAWebHatchJarvisWidgets").actionButtons(z(l));
          return [].concat(
            q(A != null ? [A] : []),
            F.length > 0
              ? [{ item: { buttons: F, type: "buttons" }, type: "item" }]
              : [],
          );
        }
        if (e.kind === "pairing_launcher") return w(l, t);
        if (e.kind === "internal_link_action_card") {
          var O,
            G =
              (O = o("WAWebHatchJarvisWidgets").connectorCard(l, e.id)) != null
                ? O
                : o("WAWebHatchJarvisWidgets").secureCredential(
                    l,
                    r != null ? r : e.id,
                  );
          if (G != null) return [{ primitive: G, type: "primitive" }];
          var Q = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(l, "title"),
            ),
            X = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(l, "subtitle"),
            ),
            Y =
              o("WAWebHatchJsonReaders").readString(l, "type") === c
                ? null
                : o("WAWebHatchUrl").toWebUrl(
                    o("WAWebHatchJsonReaders").readString(
                      o("WAWebHatchJsonReaders").readObject(l, "data"),
                      "url",
                    ),
                  );
          return q(
            [Q != null && Y != null ? "[" + Q + "](" + Y + ")" : Q, X].filter(
              Boolean,
            ),
          );
        }
        return [];
      }
    }
    function N(e) {
      var t = U(
        o("WAWebHatchJsonReaders").readString(e, "title"),
        o("WAWebHatchJsonReaders").readString(e, "subtitle"),
      );
      return t.length === 0 ||
        !o("WAWebHatchFrontendGating").isHatchSpaceEnabled()
        ? q(t)
        : [].concat(q(t), [
            {
              item: {
                buttons: [
                  {
                    isDisabled: !1,
                    label: s._(/*BTDS*/ "").toString(),
                    url: m,
                  },
                ],
                type: "buttons",
              },
              type: "item",
            },
          ]);
    }
    function M(e, t) {
      var n,
        r,
        a,
        i,
        l = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "audio_file"),
        ),
        s = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "title"),
        ),
        u = l != null ? t.get(l) : null,
        c =
          (n = u == null ? void 0 : u.mimeType) != null
            ? n
            : u == null || (r = u.encryptedMedia) == null
              ? void 0
              : r.mimeType;
      if (
        l == null ||
        s == null ||
        u == null ||
        (c == null ? void 0 : c.toLowerCase().startsWith("audio/")) !== !0
      )
        return [];
      var d = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "image_url"),
        ),
        m = d != null ? t.get(d) : null,
        p =
          (a = m == null ? void 0 : m.mimeType) != null
            ? a
            : m == null || (i = m.encryptedMedia) == null
              ? void 0
              : i.mimeType,
        _ = {
          artwork:
            (p == null ? void 0 : p.toLowerCase().startsWith("image/")) === !0
              ? m
              : null,
          title: s,
        };
      return [
        {
          item: { embedUrl: l, file: u, label: s, podcast: _, type: "audio" },
          type: "item",
        },
      ];
    }
    function w(e, t) {
      var n = o("WAWebHatchPeerInvite").parseHatchPairingLauncherAccept(e);
      return n == null
        ? A(e, t)
        : o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled()
          ? [
              {
                item: { card: n, isReadOnly: !1, type: "pairing_launcher" },
                type: "item",
              },
            ]
          : [];
    }
    function A(e, t) {
      var n = o("WAWebHatchJarvisWidgets").pairingLauncher(e);
      return n == null
        ? o("WAWebHatchJsonReaders").readString(e, "action") === d
          ? F(e, t)
          : []
        : o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled()
          ? o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            ? [{ item: { card: n, type: "pairing_share" }, type: "item" }]
            : [{ text: s._(/*BTDS*/ "").toString(), type: "markdown" }]
          : [];
    }
    function F(e, t) {
      var n = U(
          o("WAWebHatchJsonReaders").readString(e, "title"),
          o("WAWebHatchJsonReaders").readString(e, "body"),
        ),
        r = n.length > 0 ? n : [t];
      return O(r.join("\n"));
    }
    function O(e) {
      var t = o(
        "WAWebHatchPeerInvitationLinkText",
      ).withoutHatchPeerInvitationLinks(e);
      return [
        { text: t !== "" ? t : s._(/*BTDS*/ "").toString(), type: "markdown" },
      ];
    }
    function B(e, t) {
      var n,
        r = (
          (n = o("WAWebHatchJsonReaders").readArray(e, "options")) != null
            ? n
            : []
        )
          .map(function (e) {
            return typeof e == "string"
              ? o("WAWebHatchJarvisWidgets").text(e)
              : null;
          })
          .filter(Boolean),
        a = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(
            o("WAWebHatchJsonReaders").readObject(e, "custom_input"),
            "placeholder",
          ),
        );
      return r.length === 0 && a == null
        ? null
        : {
            customInputPlaceholder: a,
            options: r,
            type: "options",
            widgetId: t,
          };
    }
    function W(e) {
      if (
        e.length > 0 &&
        e.every(function (e) {
          return e.kind === "image";
        })
      )
        return [{ item: { media: e, type: "media" }, type: "item" }];
      for (var t = [], n = 0; n < e.length; n += p)
        t.push({
          item: { inVideoRun: !0, media: e.slice(n, n + p), type: "media" },
          type: "item",
        });
      return t;
    }
    function q(e) {
      return e.length > 0 ? [{ text: e.join("\n"), type: "markdown" }] : [];
    }
    function U(e, t) {
      var n = o("WAWebHatchJarvisWidgets").text(e),
        r = o("WAWebHatchJarvisWidgets").text(t);
      return [].concat(
        n != null ? ["**" + n + "**"] : [],
        r != null ? [r] : [],
      );
    }
    function V(e) {
      return e.map(function (e, t) {
        return t + 1 + ". " + e;
      });
    }
    function H(e) {
      e: {
        var t = o("WAWebHatchJsonReaders").readString(e, "kind");
        if (t === "rich_place") {
          var n = o("WAWebHatchJarvisWidgets").text(
            o("WAWebHatchJsonReaders").readString(e, "name"),
          );
          return n != null
            ? G("**" + n + "**", [
                o("WAWebHatchJsonReaders").readString(e, "category"),
                o("WAWebHatchJsonReaders").readString(e, "description"),
              ])
            : null;
        }
        if (t === "marker") {
          var r = o("WAWebHatchJarvisWidgets").text(
            o("WAWebHatchJsonReaders").readString(e, "title"),
          );
          return r != null
            ? G(r, [o("WAWebHatchJsonReaders").readString(e, "subtitle")])
            : null;
        }
        if (t === "marketplace_listing") {
          var a,
            i = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(e, "name"),
            );
          if (i == null) return null;
          var l = o("WAWebHatchUrl").toWebUrl(
            o("WAWebHatchJsonReaders").readString(e, "url"),
          );
          return G(l != null ? "[" + i + "](" + l + ")" : i, [
            (a = o("WAWebHatchJsonReaders").readString(e, "sale_price")) != null
              ? a
              : o("WAWebHatchJsonReaders").readString(e, "price"),
          ]);
        }
        return null;
      }
    }
    function G(e, t) {
      var n = t.map(o("WAWebHatchJarvisWidgets").text).filter(Boolean);
      return n.length > 0 ? "- " + e + ": " + n.join(" \xB7 ") : "- " + e;
    }
    function z(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "button");
      return [].concat(
        t != null ? [t] : [],
        o("WAWebHatchJsonReaders").readObjects(e, "secondary_buttons"),
      );
    }
    function j(e) {
      var t;
      return (t = e.split("/").pop()) != null ? t : e;
    }
    function K(e, t, n) {
      var r = [],
        a = e.rows.filter(function (e) {
          var n = o("WAWebHatchJarvisWidgets").connectorCardForRow(e, t);
          return (
            n != null && r.push({ primitive: n, type: "primitive" }),
            n == null
          );
        });
      return r.length === 0
        ? [{ item: { fileMetadata: n, list: e, type: "list" }, type: "item" }]
        : [].concat(
            q(U(e.title, e.subtitle)),
            r,
            a.length > 0
              ? [
                  {
                    item: {
                      fileMetadata: n,
                      list: { rows: a, subtitle: null, title: null },
                      type: "list",
                    },
                    type: "item",
                  },
                ]
              : [],
          );
    }
    function Q(e) {
      var t = e.map(function (e) {
        var t,
          n = o("WAWebHatchUrl").toWebUrl(e.uri);
        return {
          __typename: "GenAISourcedItem",
          favicon:
            e.faviconUrl != null
              ? { __typename: "GenAIMediaItem", url: e.faviconUrl }
              : null,
          source_display_name: e.label,
          source_subtitle:
            (t = e.domain) != null
              ? t
              : n != null
                ? o("WAWebHatchJarvisWidgets").siteName(n)
                : e.uri,
          source_type: "THIRD_PARTY",
          source_url: n,
        };
      });
      return t.length > 0
        ? [
            {
              primitive: {
                __typename: "GenAISearchResultPrimitive",
                sources: t,
              },
              type: "primitive",
            },
          ]
        : [];
    }
    ((l.buildHatchJarvisRender = h),
      (l.isHatchShoppingRenderable = y),
      (l.getHatchJarvisCodeLanguage = C));
  },
  226,
);
