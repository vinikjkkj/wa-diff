__d(
  "WAWebHatchJarvisRender",
  [
    "fbt",
    "WAWebAIHatchIdentityStore",
    "WAWebHatchFrontendGating",
    "WAWebHatchJarvisIdeaCardData",
    "WAWebHatchJarvisMap.react",
    "WAWebHatchJarvisMedia",
    "WAWebHatchJarvisNodeCard",
    "WAWebHatchJarvisText",
    "WAWebHatchJarvisWidgets",
    "WAWebHatchJsonReaders",
    "WAWebHatchPaymentHandoff",
    "WAWebHatchPeerInvitationLinkText",
    "WAWebHatchPeerInvite",
    "WAWebHatchShoppingCart",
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
            ? w(
                o,
                t.displayText,
                t.fileMetadata,
                t.messageId,
                (r == null ? void 0 : r.readOnly) === !0,
                r == null ? void 0 : r.shoppingEnabled,
                r == null ? void 0 : r.avatarVideoVariants,
              )
            : [],
        i = [].concat(
          a.length > 0 ? a : v(t, r),
          t.inlineWidgets.flatMap(M),
          re(t.citations),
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
            s.push(k(d));
            break e;
          }
          if (
            ((typeof c == "object" && c !== null) || typeof c == "function") &&
            c.type === "primitive" &&
            "primitive" in c
          ) {
            var m = c.primitive;
            s.push(I(m));
            break e;
          }
          if (
            ((typeof c == "object" && c !== null) || typeof c == "function") &&
            c.type === "item" &&
            "item" in c
          ) {
            var p = c.item,
              _ = T(p, r == null ? void 0 : r.codeTexts);
            if (_ != null) s.push(_);
            else {
              var f = "" + e + l.size;
              (l.set(f, x(p, r)), s.push(D(f)));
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
        C(r, e.fileMetadata) &&
        o("WAWebHatchShoppingGate.react").isHatchShoppingEnabled(t)
      );
    }
    function C(e, t) {
      return e.kind === "shopping_results" || e.kind === "shopping_results_v2"
        ? o("WAWebHatchShoppingData").decodeShoppingResults(e.data, t).products
            .length > 0
        : e.kind === "shopping_cart"
          ? o("WAWebHatchShoppingCart").decodeHatchShoppingCart(e.data) != null
          : !1;
    }
    function b(e) {
      return e != null ? g.get(e.toLowerCase()) : null;
    }
    function v(e, t) {
      var n = S(e.displayText, e.fileMetadata);
      return (t == null ? void 0 : t.forForwarding) === !0 ? n : L(n);
    }
    function S(e, t) {
      var n = [],
        r = [],
        a = [],
        i = !1,
        l = function () {
          var e = r.join("\n").trim();
          (e !== "" && n.push({ text: e, type: "markdown" }), (r = []));
        },
        s = function () {
          (n.push.apply(n, z(a)), (a = []));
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
              p = R(d, (m = t.get(d.url)) != null ? m : null);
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
    function R(e, t) {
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
    function L(e) {
      var t = new Map();
      for (var n of e)
        if (n.type === "item" && n.item.type === "media")
          for (var r of n.item.media) {
            var a = E({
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
                ? E({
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
    function E(e) {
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
    function k(e) {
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
    function I(e) {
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
    function T(e, t) {
      if (e.type !== "file") return null;
      var n = b(e.fileExtension),
        r = t == null ? void 0 : t.get(e.embedUrl);
      return n == null || r == null
        ? null
        : I({
            __typename: "GenAICodeUXPrimitive",
            code_blocks: [
              { __typename: "GenAICodeBlockData", content: r, type: "DEFAULT" },
            ],
            language: n,
          });
    }
    function D(e) {
      return {
        __typename: "GenAIUnifiedResponseSection",
        view_model: {
          __typename: "GenAISingleLayoutViewModel",
          primitive: { __typename: "GenAIFilePrimitive", title: e, url: e },
        },
      };
    }
    function x(e, t) {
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
                list: babelHelpers.extends({}, o, {
                  moreRows: o.moreRows.map($),
                  rows: o.rows.map($),
                }),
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
    function $(e) {
      return N(P(e));
    }
    function P(e) {
      var t = e.flight;
      return t != null
        ? babelHelpers.extends({}, e, {
            flight: babelHelpers.extends({}, t, {
              bookingMessage: null,
              bookingTitle: null,
              fareOptions: t.fareOptions.map(function (e) {
                return babelHelpers.extends({}, e, { bookingMessage: null });
              }),
            }),
          })
        : e;
    }
    function N(e) {
      return e.replyText != null
        ? babelHelpers.extends({}, e, { replyText: null })
        : e;
    }
    function M(e) {
      if (e.kind !== "option") return [];
      var t = V(e.data, e.id);
      return t != null ? [{ item: t, type: "item" }] : [];
    }
    function w(e, t, n, r, a, i, l) {
      var s = e.data;
      e: {
        if (e.kind === "shopping_results" || e.kind === "shopping_results_v2") {
          var u = o("WAWebHatchJarvisWidgets").productCards(s, n),
            d =
              !a &&
              o("WAWebHatchShoppingData").decodeShoppingResults(s, n).products
                .length > 0 &&
              (i != null
                ? i
                : o(
                    "WAWebHatchShoppingGate.react",
                  ).isHatchShoppingRenderEnabled());
          return u.length > 0 || d
            ? [
                {
                  item: {
                    fileMetadata: n,
                    products: u,
                    shoppingData: s,
                    widgetId: e.id,
                    type: "products",
                  },
                  type: "item",
                },
              ]
            : [];
        }
        if (e.kind === "shopping_cart") return G(s, a, i);
        if (e.kind === "generic_list") {
          var m = o("WAWebHatchJarvisWidgets").list(s);
          return m != null
            ? ne(m, e.id, n)
            : j(
                K(
                  o("WAWebHatchJsonReaders").readString(s, "title"),
                  o("WAWebHatchJsonReaders").readString(s, "subtitle"),
                ),
              );
        }
        if (e.kind === "browser_task") {
          var p = o("WAWebHatchJarvisWidgets").browserTask(s);
          return p != null ? [{ primitive: p, type: "primitive" }] : [];
        }
        if (e.kind === "option") {
          var _ = V(s, e.id);
          return _ != null ? [{ item: _, type: "item" }] : [];
        }
        if (e.kind === "image_options") {
          var f = o("WAWebHatchJsonReaders").readObjects(s, "images"),
            g = [],
            h = [];
          for (var y of f) {
            var C = o("WAWebHatchJarvisWidgets").text(
                o("WAWebHatchJsonReaders").readString(y, "path"),
              ),
              b = o("WAWebHatchJarvisWidgets").text(
                o("WAWebHatchJsonReaders").readString(y, "label"),
              ),
              v = C != null ? n.get(C) : null;
            C != null &&
              v != null &&
              g.push({
                embedUrl: C,
                file: v,
                kind: "image",
                label: b != null ? b : "",
              });
            var S = b != null ? b : C != null ? te(C) : null;
            S != null && h.push(S);
          }
          return [].concat(z(g), j(X(h)));
        }
        if (e.kind === "podcast") return O(s, n);
        if (e.kind === "voice_options") {
          var L = H(s, e.id);
          return L != null
            ? [{ item: L, type: "item" }]
            : j(
                X(
                  o("WAWebHatchJsonReaders")
                    .readObjects(s, "options")
                    .map(function (e) {
                      return o("WAWebHatchJarvisWidgets").text(
                        o("WAWebHatchJsonReaders").readString(e, "name"),
                      );
                    })
                    .filter(Boolean),
                ),
              );
        }
        if (e.kind === "avatar_share") return F(s, l);
        if (e.kind === "navigation")
          return j(
            K(
              o("WAWebHatchJsonReaders").readString(s, "title"),
              o("WAWebHatchJsonReaders").readString(s, "summary"),
            ),
          );
        if (e.kind === "idea_group") {
          var E = o("WAWebHatchJsonReaders").readObject(s, "navigation");
          return j(
            K(
              o("WAWebHatchJsonReaders").readString(E, "title"),
              o("WAWebHatchJsonReaders").readString(E, "summary"),
            ),
          );
        }
        if (e.kind === "local_map") return Y(s, n, !a);
        if (e.kind === "marketplace_map") return Y(s, n, !1);
        if (e.kind === "html") {
          var k,
            I = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(s, "fallback_text"),
            ),
            T = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(s, "html_file"),
            ),
            D = j(I != null ? [I] : []);
          if (
            T == null ||
            !T.startsWith(o("WAWebHatchJarvisText").HATCH_JARVIS_SANDBOX_PREFIX)
          )
            return D;
          var x = R({ label: "", url: T }, (k = n.get(T)) != null ? k : null);
          return x.type === "file"
            ? [].concat(D, [{ item: x, type: "item" }])
            : D;
        }
        if (e.kind === "space_build_completed") {
          var $ = o("WAWebHatchJarvisWidgets").spaceCard(s);
          return $ != null
            ? [{ primitive: $, type: "primitive" }]
            : j(
                K(
                  o("WAWebHatchJsonReaders").readString(s, "display_name"),
                  o("WAWebHatchJsonReaders").readString(s, "summary"),
                ),
              );
        }
        if (e.kind === "letter") return Q(s, a);
        if (e.kind === "external_link") {
          var P = o("WAWebHatchJarvisWidgets").linkCard(s, t);
          return P != null
            ? [
                {
                  item: { card: P, fileMetadata: n, type: "link_card" },
                  type: "item",
                },
              ]
            : [];
        }
        if (e.kind === "idea" || e.kind === "discovery_pool_idea_id")
          return oe(s, a);
        if (
          e.kind === "text_with_button" ||
          e.kind === "complimentary_subscription"
        ) {
          var N = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(s, "text"),
            ),
            M = o("WAWebHatchJarvisWidgets").actionButtons(ee(s));
          return [].concat(
            j(N != null ? [N] : []),
            M.length > 0
              ? [{ item: { buttons: M, type: "buttons" }, type: "item" }]
              : [],
          );
        }
        if (e.kind === "pairing_launcher") return B(s, t);
        if (e.kind === "internal_link_action_card") {
          var w,
            W =
              (w = o("WAWebHatchJarvisWidgets").connectorCard(s, e.id)) != null
                ? w
                : o("WAWebHatchJarvisWidgets").secureCredential(
                    s,
                    r != null ? r : e.id,
                  );
          if (W != null) return [{ primitive: W, type: "primitive" }];
          var q = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(s, "title"),
            ),
            U = o("WAWebHatchJarvisWidgets").text(
              o("WAWebHatchJsonReaders").readString(s, "subtitle"),
            ),
            J =
              o("WAWebHatchJsonReaders").readString(s, "type") === c
                ? null
                : o("WAWebHatchUrl").toWebUrl(
                    o("WAWebHatchJsonReaders").readString(
                      o("WAWebHatchJsonReaders").readObject(s, "data"),
                      "url",
                    ),
                  );
          return j(
            [q != null && J != null ? "[" + q + "](" + J + ")" : q, U].filter(
              Boolean,
            ),
          );
        }
        if (e.kind === "node_card") {
          var Z = o("WAWebHatchJarvisNodeCard").hatchJarvisNodeCard(s);
          return Z != null
            ? [
                {
                  item: { fileMetadata: n, list: Z, type: "list" },
                  type: "item",
                },
              ]
            : [];
        }
        return e.kind === "payment_handoff" ? A(e, t, a) : [];
      }
    }
    function A(e, t, n) {
      var r =
        !n && o("WAWebHatchFrontendGating").isHatchUpiPaymentCardEnabled()
          ? o("WAWebHatchPaymentHandoff").parseHatchPaymentHandoff(e)
          : null;
      return r != null
        ? [
            {
              item: { fallbackText: t, handoff: r, type: "payment_handoff" },
              type: "item",
            },
          ]
        : [];
    }
    function F(e, t) {
      var n = K(
        o("WAWebHatchJsonReaders").readString(e, "title"),
        o("WAWebHatchJsonReaders").readString(e, "subtitle"),
      );
      if (n.length === 0) return j(n);
      var r = o("WAWebHatchFrontendGating").isHatchSpaceEnabled()
          ? [{ isDisabled: !1, label: s._(/*BTDS*/ "").toString(), url: m }]
          : [],
        a = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(e, "video_variant"),
        );
      if (
        a != null &&
        o("WAWebAIHatchIdentityStore").getHatchSecureVideoVariant(t, a) != null
      ) {
        var i = {
          openInMuseButtons: r,
          shareLabel: o("WAWebHatchJarvisWidgets").text(
            o("WAWebHatchJsonReaders").readString(e, "button_text"),
          ),
          type: "avatar_share",
          videoVariant: a,
        };
        return [{ item: i, type: "item" }].concat(j(n));
      }
      return r.length === 0
        ? j(n)
        : [].concat(j(n), [
            { item: { buttons: r, type: "buttons" }, type: "item" },
          ]);
    }
    function O(e, t) {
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
    function B(e, t) {
      var n = o("WAWebHatchPeerInvite").parseHatchPairingLauncherAccept(e);
      return n == null
        ? W(e, t)
        : o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled()
          ? [
              {
                item: { card: n, isReadOnly: !1, type: "pairing_launcher" },
                type: "item",
              },
            ]
          : [];
    }
    function W(e, t) {
      var n = o("WAWebHatchJarvisWidgets").pairingLauncher(e);
      return n == null
        ? o("WAWebHatchJsonReaders").readString(e, "action") === d
          ? q(e, t)
          : []
        : o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled()
          ? o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            ? [{ item: { card: n, type: "pairing_share" }, type: "item" }]
            : [{ text: s._(/*BTDS*/ "").toString(), type: "markdown" }]
          : [];
    }
    function q(e, t) {
      var n = K(
          o("WAWebHatchJsonReaders").readString(e, "title"),
          o("WAWebHatchJsonReaders").readString(e, "body"),
        ),
        r = n.length > 0 ? n : [t];
      return U(r.join("\n"));
    }
    function U(e) {
      var t = o(
        "WAWebHatchPeerInvitationLinkText",
      ).withoutHatchPeerInvitationLinks(e);
      return [
        { text: t !== "" ? t : s._(/*BTDS*/ "").toString(), type: "markdown" },
      ];
    }
    function V(e, t) {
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
            remembersPick: !0,
            type: "options",
            widgetId: t,
          };
    }
    function H(e, t) {
      if (o("WAWebHatchJsonReaders").readBool(e, "switch_voice") === !1)
        return null;
      var n = o("WAWebHatchJsonReaders")
        .readObjects(e, "options")
        .map(function (e) {
          var t;
          return (t = o("WAWebHatchJarvisWidgets").text(
            o("WAWebHatchJsonReaders").readString(e, "label"),
          )) != null
            ? t
            : o("WAWebHatchJarvisWidgets").text(
                o("WAWebHatchJsonReaders").readString(e, "name"),
              );
        })
        .filter(Boolean);
      return n.length === 0
        ? null
        : {
            customInputPlaceholder: null,
            options: n,
            remembersPick: !1,
            type: "options",
            widgetId: t,
          };
    }
    function G(e, t, n) {
      var r = t ? null : o("WAWebHatchShoppingCart").decodeHatchShoppingCart(e);
      return r == null ||
        !(n != null
          ? n
          : o("WAWebHatchShoppingGate.react").isHatchShoppingRenderEnabled())
        ? []
        : [{ item: { cart: r, type: "shopping_cart" }, type: "item" }];
    }
    function z(e) {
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
    function j(e) {
      return e.length > 0 ? [{ text: e.join("\n"), type: "markdown" }] : [];
    }
    function K(e, t) {
      var n = o("WAWebHatchJarvisWidgets").text(e),
        r = o("WAWebHatchJarvisWidgets").text(t);
      return [].concat(
        n != null ? ["**" + n + "**"] : [],
        r != null ? [r] : [],
      );
    }
    function Q(e, t) {
      var n = o("WAWebHatchJarvisWidgets").letter(e);
      if (n == null) return [];
      if (!t) return [{ item: { letter: n, type: "letter" }, type: "item" }];
      var r = "**" + n.title + "**";
      return j(
        [n.emoji != null ? n.emoji + " " + r : r].concat(
          n.byline != null ? [n.byline] : [],
        ),
      );
    }
    function X(e) {
      return e.map(function (e, t) {
        return t + 1 + ". " + e;
      });
    }
    function Y(e, t, n) {
      var r = o("WAWebHatchJsonReaders").readObject(e, "typed_data"),
        a = o("WAWebHatchJarvisWidgets").text(
          o("WAWebHatchJsonReaders").readString(r, "motivation"),
        ),
        i = a != null ? [a] : [],
        l = o("WAWebHatchJsonReaders")
          .readObjects(r, "elements")
          .map(J)
          .filter(Boolean),
        s = n ? o("WAWebHatchJarvisWidgets").localMap(e, t) : null,
        u =
          s != null &&
          s.places.length === l.length &&
          o("WAWebHatchJarvisMap.react").getHatchJarvisMapViewport(s.places) !=
            null
            ? s
            : null;
      if (u == null) return j([].concat(i, l));
      var c = o("WAWebHatchJarvisText").toHatchJarvisWhatsAppEmphasis(
        l.join("\n"),
      );
      return [
        {
          item: { fileMetadata: t, map: u, placesMarkdown: c, type: "map" },
          type: "item",
        },
      ].concat(j(i));
    }
    function J(e) {
      e: {
        var t = o("WAWebHatchJsonReaders").readString(e, "kind");
        if (t === "rich_place") {
          var n = o("WAWebHatchJarvisWidgets").text(
            o("WAWebHatchJsonReaders").readString(e, "name"),
          );
          return n != null
            ? Z("**" + n + "**", [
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
            ? Z(r, [o("WAWebHatchJsonReaders").readString(e, "subtitle")])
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
          return Z(l != null ? "[" + i + "](" + l + ")" : i, [
            (a = o("WAWebHatchJsonReaders").readString(e, "sale_price")) != null
              ? a
              : o("WAWebHatchJsonReaders").readString(e, "price"),
          ]);
        }
        return null;
      }
    }
    function Z(e, t) {
      var n = t.map(o("WAWebHatchJarvisWidgets").text).filter(Boolean);
      return n.length > 0 ? "- " + e + ": " + n.join(" \xB7 ") : "- " + e;
    }
    function ee(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "button");
      return [].concat(
        t != null ? [t] : [],
        o("WAWebHatchJsonReaders").readObjects(e, "secondary_buttons"),
      );
    }
    function te(e) {
      var t;
      return (t = e.split("/").pop()) != null ? t : e;
    }
    function ne(e, t, n) {
      var r = [],
        a = e.rows.filter(function (e) {
          var n = o("WAWebHatchJarvisWidgets").connectorCardForRow(e, t);
          return (
            n != null && r.push({ primitive: n, type: "primitive" }),
            n == null
          );
        });
      if (r.length === 0)
        return [
          { item: { fileMetadata: n, list: e, type: "list" }, type: "item" },
        ];
      var i =
        a.length > 0
          ? K(e.title, e.subtitle)
          : [[e.title, e.subtitle].filter(Boolean).join("\n\n")].filter(
              Boolean,
            );
      return [].concat(
        j(i),
        r,
        a.length > 0
          ? [
              {
                item: {
                  fileMetadata: n,
                  list: {
                    moreRows: e.moreRows,
                    rows: a,
                    subtitle: null,
                    title: null,
                  },
                  type: "list",
                },
                type: "item",
              },
            ]
          : [],
      );
    }
    function re(e) {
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
    function oe(e, t) {
      var n = o("WAWebHatchJarvisIdeaCardData").parseHatchJarvisIdeaCard(e);
      return n != null
        ? [
            {
              item: { card: n, isReadOnly: t, type: "idea_card" },
              type: "item",
            },
          ]
        : [];
    }
    ((l.buildHatchJarvisRender = h),
      (l.isHatchShoppingRenderable = y),
      (l.getHatchJarvisCodeLanguage = b));
  },
  226,
);
