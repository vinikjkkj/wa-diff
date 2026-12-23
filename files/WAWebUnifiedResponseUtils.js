__d(
  "WAWebUnifiedResponseUtils",
  [
    "WACryptoSha256",
    "WAHex",
    "WAWebBotUnifiedResponseGating",
    "WAWebQplFlowWrapper",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("qpl")._(891428050, "1412"),
      s = "CANCEL_REASONING",
      u = new Set(["LOCAL", "SAVED"]),
      c = (function () {
        function t() {}
        var n = t.prototype;
        return (
          (n.markerStart = function (n) {
            e != null &&
              o("WAWebQplFlowWrapper").QPL.markerStart(e, { annotations: n });
          }),
          (n.markerEnd = function (n) {
            e != null && o("WAWebQplFlowWrapper").QPL.markerEnd(e, n);
          }),
          (n.markerPoint = function (n) {
            e != null && o("WAWebQplFlowWrapper").QPL.markerPoint(e, n);
          }),
          t
        );
      })();
    function d(e) {
      return e == null
        ? []
        : e.primitive
          ? [e.primitive]
          : e.primitives
            ? e.primitives
            : [];
    }
    function m(e) {
      var t = [];
      for (var n of e.sections)
        for (var r of d(n.view_model)) "imagine_type" in r && t.push(r);
      return t;
    }
    function p(e) {
      return String(e) === "ANIMATE";
    }
    function _(e) {
      var t,
        n = []
          .concat(e.sections, (t = e.footer_sections) != null ? t : [])
          .filter(function (e) {
            var t = e.view_model;
            return b(t);
          });
      return n.some(function (e) {
        return d(e.view_model).some(function (e) {
          var t, n, r, o;
          return (
            "imagine_type" in e &&
            p(e.imagine_type) &&
            ((t =
              (n = (r = e.media) == null ? void 0 : r.url) != null
                ? n
                : (o = e.media) == null
                  ? void 0
                  : o.url_fallback) != null
              ? t
              : "") === ""
          );
        });
      });
    }
    async function f(e) {
      var t = await o("WACryptoSha256").sha256(new TextEncoder().encode(e));
      return o("WAHex").toLowerCaseHex(new Uint8Array(t));
    }
    function g(e) {
      var t = e.unifiedResponse;
      return t == null
        ? !1
        : h(t) ||
            o("WAWebBotUnifiedResponseGating").isUnifiedResponseReceiverEnabled(
              e.t,
            );
    }
    function h(e) {
      return (
        y(e) &&
        o(
          "WAWebBotUnifiedResponseGating",
        ).isUnifiedResponseImagineReceiverEnabled()
      );
    }
    function y(e) {
      if (e == null) return !1;
      var t = !1;
      for (var n of e.sections) {
        var r = d(n.view_model);
        for (var o of r)
          if (o.__typename === "GenAIImaginePrimitive") t = !0;
          else if (o.__typename === "GenAIMarkdownTextUXPrimitive") {
            if (o.inline_entities && o.inline_entities.length > 0) return !1;
          } else return !1;
      }
      return t;
    }
    function C(e) {
      var t,
        n = e.sections.map(function (e) {
          var t = e.view_model;
          return b(t) ? d(t).length : 0;
        }),
        r = n.reduce(function (e, t) {
          return e + t;
        }, 0),
        o = m(e);
      return (
        n.length > 0 &&
        n.every(function (e) {
          return e > 0;
        }) &&
        o.length === r &&
        o.every(v) &&
        ((t = e.footer_sections) != null ? t : []).length === 0 &&
        !fe(e) &&
        e.streaming_action == null
      );
    }
    function b(e) {
      if (e == null) return !1;
      var t = e.__typename;
      return (
        t === "GenAISingleLayoutViewModel" ||
        t === "GenAIGridLayoutViewModel" ||
        t === "GenAIHScrollLayoutViewModel" ||
        t === "GenAIVStackLayoutViewModel"
      );
    }
    function v(e) {
      var t,
        n = (t = e.status) == null ? void 0 : t.status;
      return n == null || String(n) === "READY";
    }
    function S(e) {
      return R(e) != null;
    }
    function R(e) {
      var t;
      if (e == null) return null;
      var n = [].concat(e.sections, (t = e.footer_sections) != null ? t : []);
      for (var r of n)
        for (var o of d(r.view_model))
          if (o.__typename === "GenAIMetaSubsQuotaUpsellPrimitive") return o;
      return null;
    }
    function L(e) {
      var t;
      if (e == null || ((t = e.footer_sections) != null ? t : []).length > 0)
        return null;
      var n = e.sections.at(-1),
        r = d(n == null ? void 0 : n.view_model).at(-1);
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIBrowserTaskPrimitive" &&
          "browser_task_id" in e
        ) {
          var t = e.browser_task_id;
          return typeof t == "string" && t.trim() !== "" ? t.trim() : null;
        }
        return null;
      })(r);
    }
    function E(e) {
      var t;
      return (
        e.sections.length > 0 ||
        ((t = e.footer_sections) != null ? t : []).length > 0
      );
    }
    function k(e) {
      var t;
      return []
        .concat(e.sections, (t = e.footer_sections) != null ? t : [])
        .every(function (e) {
          return e.view_model != null;
        });
    }
    function I(e) {
      var t = e.footer_sections,
        n = e.sections;
      return (
        D(n) &&
        (t == null || D(t)) &&
        [].concat(n, t != null ? t : []).every(function (e) {
          return T(e.view_model);
        })
      );
    }
    function T(e) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.__typename === "GenAISingleLayoutViewModel"
        ) {
          var n = t;
          return x(n.primitive);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          (t.__typename === "GenAIActionRowLayoutViewModel" ||
            t.__typename === "GenAIAddonActionLayoutViewModel" ||
            t.__typename === "GenAIFlexibleCountGridLayoutViewModel" ||
            t.__typename === "GenAIGridLayoutViewModel" ||
            t.__typename === "GenAIHScrollLayoutViewModel" ||
            t.__typename === "GenAIIGSuggestedBloomCardLayoutViewModel" ||
            t.__typename === "GenAIVStackLayoutViewModel")
        ) {
          var r = t;
          return D(r.primitives);
        }
        return D(d(e));
      })(e);
    }
    function D(e) {
      return Array.isArray(e) && e.every(x);
    }
    function x(e) {
      return e != null && typeof e == "object" && !Array.isArray(e);
    }
    function $(e) {
      var t,
        n,
        r = e.sections;
      return (
        L(e) != null &&
        r.length === 1 &&
        d(r[0].view_model).length === 1 &&
        ((t = e.embedded_screens) != null ? t : []).length === 0 &&
        ((n = e.nested_responses) != null ? n : []).length === 0 &&
        e.streaming_action == null
      );
    }
    function P(e) {
      var t;
      return (t = R(e)) == null ? void 0 : t.benefit_type;
    }
    var N = [
      "GenAIFilePrimitive",
      "GenAIImaginePrimitive",
      "GenAIImagePrimitive",
      "GenAIReelPrimitive",
    ];
    function M(e) {
      if (e != null) return { data: e };
    }
    function w(e) {
      if (e == null) return !1;
      for (var t of e.sections) {
        var n = d(t.view_model);
        for (var r of n) if (N.includes(r.__typename)) return !0;
      }
      return !1;
    }
    function A(e) {
      return (
        e != null &&
        j(e).some(function (e) {
          return d(e).some(function (e) {
            var t = e.__typename;
            return N.includes(t);
          });
        })
      );
    }
    function F(e) {
      return e == null
        ? !1
        : z(e).some(function (e) {
            return d(e.view_model).some(B);
          });
    }
    function O(e) {
      var t = 0;
      for (var n of [].concat(
        e.sections,
        (r = e.footer_sections) != null ? r : [],
      )) {
        var r;
        t += d(n.view_model).filter(B).length;
      }
      return t >= 2;
    }
    function B(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIMuseConnectorActionCardPrimitive"
      );
    }
    function W(e) {
      return e == null
        ? !1
        : j(e).some(function (e) {
            return d(e).some(q);
          });
    }
    function q(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIBrowserTaskPrimitive"
      );
    }
    function U(e) {
      return e == null
        ? !1
        : j(e).some(function (e) {
            return d(e).some(H);
          });
    }
    function V(e) {
      var t,
        n = e.sections;
      if (
        n.length !== 1 ||
        ((t = e.footer_sections) != null ? t : []).length > 0 ||
        fe(e) ||
        e.streaming_action != null
      )
        return !1;
      var r = d(n[0].view_model);
      return r.length === 1 && G(r[0]);
    }
    function H(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAISpaceCardPrimitive"
      );
    }
    function G(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAISpaceCardPrimitive" &&
          "display_name" in e &&
          "source" in e
        ) {
          var t = e.display_name,
            n = e.source;
          return typeof t == "string" && t.trim() !== "" && u.has(n);
        }
        return !1;
      })(e);
    }
    function z(e) {
      var t;
      return [].concat(
        Q(e),
        ((t = e.nested_responses) != null ? t : []).flatMap(Q),
      );
    }
    function j(e) {
      var t;
      return [].concat(
        z(e).map(function (e) {
          return e.view_model;
        }),
        [e].concat((t = e.nested_responses) != null ? t : []).flatMap(K),
      );
    }
    function K(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIUnifiedResponseInsertToStreamingCacheAction" &&
          "insertions" in e
        ) {
          var t = e.insertions;
          return (t != null ? t : []).map(function (e) {
            return e.content;
          });
        }
        return [];
      })(e.streaming_action);
    }
    function Q(e) {
      var t, n, r;
      return [].concat(
        (t = e.sections) != null ? t : [],
        (n = e.footer_sections) != null ? n : [],
        ((r = e.embedded_screens) != null ? r : []).flatMap(X),
      );
    }
    function X(e) {
      var t;
      return ((t = e.content) != null ? t : []).flatMap(function (e) {
        if ("view_model" in e) return [e];
        if ("sections" in e) {
          var t;
          return (t = e.sections) != null ? t : [];
        }
        if ("tabs" in e) {
          var n;
          return ((n = e.tabs) != null ? n : []).flatMap(function (e) {
            var t;
            return (t = e.sections) != null ? t : [];
          });
        }
        return [];
      });
    }
    function Y(e) {
      return e == null
        ? !1
        : z(e).some(function (e) {
            return d(e.view_model).some(J);
          });
    }
    function J(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAISecureCredentialRequestPrimitive"
      );
    }
    function Z(e) {
      var t = e == null ? void 0 : e.embedded_screens;
      if (t == null || t.length === 0) return [];
      var n = [];
      for (var r of t)
        for (var o of (a = r.content) != null ? a : []) {
          var a;
          if ("viewModel" in o) {
            var i = o.viewModel;
            if (i != null)
              for (var l of (s = i.sources) != null ? s : []) {
                var s;
                l.source_url != null && l.source_url !== "" && n.push(l);
              }
          }
        }
      return n;
    }
    function ee(e) {
      return e.embedded_screens == null || e.embedded_screens.length === 0
        ? e
        : babelHelpers.extends({}, e, { embedded_screens: void 0 });
    }
    function te(e) {
      var t = oe(re(e)),
        n = t.flatMap(function (e) {
          var t;
          return (t = e.sources) != null ? t : [];
        });
      return n.length === 0 || ne(e)
        ? e
        : babelHelpers.extends({}, e, {
            sections: [].concat(e.sections, [
              {
                __typename: "GenAIUnifiedResponseSection",
                view_model: {
                  __typename: "GenAISingleLayoutViewModel",
                  primitive: {
                    __typename: "GenAISearchResultPrimitive",
                    search_engine: t[0].search_engine,
                    sources: n,
                  },
                },
              },
            ]),
          });
    }
    function ne(e) {
      var t;
      return []
        .concat(e.sections, (t = e.footer_sections) != null ? t : [])
        .some(function (e) {
          return d(e.view_model).some(function (e) {
            return (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.__typename === "GenAISearchResultPrimitive"
            );
          });
        });
    }
    function re(e) {
      var t;
      return ((t = e.embedded_screens) != null ? t : [])
        .flatMap(function (e) {
          var t;
          return (t = e.content) != null ? t : [];
        })
        .flatMap(function (e) {
          var t;
          return "tabs" in e ? ((t = e.tabs) != null ? t : []) : [];
        })
        .flatMap(function (e) {
          var t;
          return (t = e.sections) != null ? t : [];
        });
    }
    function oe(e) {
      return e
        .flatMap(function (e) {
          return d(e.view_model);
        })
        .flatMap(function (e) {
          return (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              (e.__typename === "GenAISearchResultPrimitive" ||
                e.__typename === "GenAISearchResultV2Primitive")
            ) {
              var t = e;
              return [t];
            }
            return [];
          })(e);
        });
    }
    function ae(e) {
      var t = e.footer_sections,
        n = e.sections,
        r = Array.isArray(t) ? t : [];
      return [].concat(n, r).some(function (e) {
        return le(e) != null;
      })
        ? babelHelpers.extends({}, e, {
            footer_sections: Array.isArray(t) ? t.map(ie) : t,
            sections: n.map(ie),
          })
        : e;
    }
    function ie(e) {
      var t = le(e);
      return t == null
        ? e
        : babelHelpers.extends({}, e, {
            view_model: {
              __typename: "GenAISingleLayoutViewModel",
              primitive: t,
            },
          });
    }
    function le(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          ((typeof e.view_model == "object" && e.view_model !== null) ||
            typeof e.view_model == "function") &&
          e.view_model.__typename === "GenAIGridLayoutViewModel" &&
          Array.isArray(e.view_model.primitives) &&
          e.view_model.primitives.length === 1
        ) {
          var t = e.view_model.primitives[0];
          if (se(t)) return t;
        }
        return null;
      })(e);
    }
    function se(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIImagePrimitive" &&
          ((typeof e.full_image == "object" && e.full_image !== null) ||
            typeof e.full_image == "function") &&
          "height" in e.full_image &&
          "width" in e.full_image
        ) {
          var t = e.full_image.height,
            n = e.full_image.width;
          return (
            typeof t == "number" && typeof n == "number" && t > 0 && n >= t
          );
        }
        return !1;
      })(e);
    }
    function ue(e) {
      var t = e.sections,
        n = t.map(ce),
        r = new Map();
      n.forEach(function (e, t) {
        if (e != null) {
          var o = r.get(e.browser_task_id),
            a = o != null ? n[o] : null;
          (a == null || de(e, a)) && r.set(e.browser_task_id, t);
        }
      });
      var o = t.filter(function (e, t) {
        var o = n[t];
        return o == null || r.get(o.browser_task_id) === t;
      });
      return o.length === t.length
        ? e
        : babelHelpers.extends({}, e, { sections: o });
    }
    function ce(e) {
      var t = d(e.view_model);
      return t.length !== 1
        ? null
        : (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.__typename === "GenAIBrowserTaskPrimitive"
            ) {
              var t = e;
              return t;
            }
            return null;
          })(t[0]);
    }
    function de(e, t) {
      var n,
        r,
        o = (n = e.version) != null ? n : 0,
        a = (r = t.version) != null ? r : 0;
      return o !== a ? o > a : me(e) >= me(t);
    }
    function me(e) {
      var t,
        n = Number((t = e.updated_at_ms) != null ? t : 0);
      return Number.isFinite(n) ? n : 0;
    }
    function pe(e) {
      var t;
      if (e == null || fe(e)) return !1;
      var n = [].concat(e.sections, (t = e.footer_sections) != null ? t : []);
      return n.length > 0 && n.every(ge);
    }
    function _e(e) {
      var t = !1;
      for (var n of [].concat(
        e.sections,
        (r = e.footer_sections) != null ? r : [],
      )) {
        var r,
          o = n.view_model;
        if (ye(o)) return !1;
        for (var a of d(o))
          if (be(a)) t = !0;
          else if (!ve(a)) return !1;
      }
      return t;
    }
    function fe(e) {
      var t, n;
      return (
        ((t = e.nested_responses) != null ? t : []).length > 0 ||
        ((n = e.embedded_screens) != null ? n : []).length > 0
      );
    }
    function ge(e) {
      var t = d(e.view_model);
      return t.length > 0 && t.every(he);
    }
    function he(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIBotProgressStatusPrimitive" &&
        e.is_in_progress === !1
      );
    }
    function ye(e) {
      return e == null
        ? !1
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAIRichListItemLayoutViewModel"
          ? !0
          : Ce(e);
    }
    function Ce(e) {
      return (((typeof e == "object" && e !== null) ||
        typeof e == "function") &&
        e.__typename === "GenAIMultipleResponseLayoutViewModel") ||
        (((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIRichListItemLayoutViewModel")
        ? !1
        : !("primitive" in e) && !("primitives" in e);
    }
    function be(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIBotProgressStatusPrimitive"
      );
    }
    function ve(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIDividerPrimitive"
        )
          return !0;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIFooterActionPrimitive" &&
          "cta_type" in e
        ) {
          var t = e.cta_type;
          return String(t) === s;
        }
        return (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAISpacerPrimitive") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAITimestampPlaceholderPrimitive")
        );
      })(e);
    }
    ((l.UnifiedResponseQPLLogger = c),
      (l.getPrimitives = d),
      (l.getImaginePrimitives = m),
      (l.isAnimateImagineType = p),
      (l.hasGeneratingImagineVideo = _),
      (l.computeRichResponseMediaId = f),
      (l.isUnifiedResponseVisible = g),
      (l.isImagineResponse = y),
      (l.isImagineOnlyResponse = C),
      (l.isReadyImagine = v),
      (l.isQuotaUpsellResponse = S),
      (l.trailingBrowserTaskId = L),
      (l.hasUnifiedResponseContent = E),
      (l.hasEveryUnifiedViewModel = k),
      (l.hasWalkableUnifiedSections = I),
      (l.isSoleBrowserTaskCardResponse = $),
      (l.getQuotaUpsellBenefitType = P),
      (l.MEDIA_PRIMITIVE_TYPENAMES = N),
      (l.buildUnifiedResponseFromRawData = M),
      (l.unifiedResponseHasMediaContent = w),
      (l.unifiedResponseHasAnyMedia = A),
      (l.unifiedResponseHasConnectorActionCard = F),
      (l.hasMultipleConnectorActionCards = O),
      (l.unifiedResponseHasBrowserTaskCard = W),
      (l.unifiedResponseHasSpaceCard = U),
      (l.isSoleSpaceCardResponse = V),
      (l.getAllSections = z),
      (l.getForwardedViewModels = j),
      (l.unifiedResponseHasSecureCredentialRequest = Y),
      (l.isSecureCredentialRequest = J),
      (l.getMetaAiEmbeddedSources = Z),
      (l.stripEmbeddedScreens = ee),
      (l.withEmbeddedSourcesSection = te),
      (l.withLoneLandscapeImagesInSingleLayout = ae),
      (l.highestVersionBrowserTasks = ue),
      (l.isSettledProgressStatusOnly = pe),
      (l.isProgressStatusOnly = _e),
      (l.hasNestedOrEmbeddedContent = fe),
      (l.isUnreadableLayout = Ce));
  },
  98,
);
