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
            return v(t);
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
      var t = e.t,
        n = e.unifiedResponse;
      return h({ unifiedResponse: n, t }) && I(n);
    }
    function h(e) {
      var t = e.unifiedResponse;
      return t == null
        ? !1
        : y(t) ||
            o("WAWebBotUnifiedResponseGating").isUnifiedResponseReceiverEnabled(
              e.t,
            );
    }
    function y(e) {
      return (
        C(e) &&
        o(
          "WAWebBotUnifiedResponseGating",
        ).isUnifiedResponseImagineReceiverEnabled()
      );
    }
    function C(e) {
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
    function b(e) {
      var t,
        n = e.sections.map(function (e) {
          var t = e.view_model;
          return v(t) ? d(t).length : 0;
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
        o.every(S) &&
        ((t = e.footer_sections) != null ? t : []).length === 0 &&
        !ge(e) &&
        e.streaming_action == null
      );
    }
    function v(e) {
      if (e == null) return !1;
      var t = e.__typename;
      return (
        t === "GenAISingleLayoutViewModel" ||
        t === "GenAIGridLayoutViewModel" ||
        t === "GenAIHScrollLayoutViewModel" ||
        t === "GenAIVStackLayoutViewModel"
      );
    }
    function S(e) {
      var t,
        n = (t = e.status) == null ? void 0 : t.status;
      return n == null || String(n) === "READY";
    }
    function R(e) {
      return L(e) != null;
    }
    function L(e) {
      var t;
      if (e == null) return null;
      var n = [].concat(e.sections, (t = e.footer_sections) != null ? t : []);
      for (var r of n)
        for (var o of d(r.view_model))
          if (o.__typename === "GenAIMetaSubsQuotaUpsellPrimitive") return o;
      return null;
    }
    function E(e) {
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
    function k(e) {
      var t;
      return (
        e.sections.length > 0 ||
        ((t = e.footer_sections) != null ? t : []).length > 0
      );
    }
    function I(e) {
      var t;
      return []
        .concat(e.sections, (t = e.footer_sections) != null ? t : [])
        .every(function (e) {
          return e.view_model != null;
        });
    }
    function T(e) {
      var t = e.footer_sections,
        n = e.sections;
      return (
        x(n) &&
        (t == null || x(t)) &&
        [].concat(n, t != null ? t : []).every(function (e) {
          return D(e.view_model);
        })
      );
    }
    function D(e) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.__typename === "GenAISingleLayoutViewModel"
        ) {
          var n = t;
          return $(n.primitive);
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
          return x(r.primitives);
        }
        return x(d(e));
      })(e);
    }
    function x(e) {
      return Array.isArray(e) && e.every($);
    }
    function $(e) {
      return e != null && typeof e == "object" && !Array.isArray(e);
    }
    function P(e) {
      var t,
        n,
        r = e.sections;
      return (
        E(e) != null &&
        r.length === 1 &&
        d(r[0].view_model).length === 1 &&
        ((t = e.embedded_screens) != null ? t : []).length === 0 &&
        ((n = e.nested_responses) != null ? n : []).length === 0 &&
        e.streaming_action == null
      );
    }
    function N(e) {
      var t;
      return (t = L(e)) == null ? void 0 : t.benefit_type;
    }
    var M = [
      "GenAIFilePrimitive",
      "GenAIImaginePrimitive",
      "GenAIImagePrimitive",
      "GenAIReelPrimitive",
    ];
    function w(e) {
      if (e != null) return { data: e };
    }
    function A(e) {
      if (e == null) return !1;
      for (var t of e.sections) {
        var n = d(t.view_model);
        for (var r of n) if (M.includes(r.__typename)) return !0;
      }
      return !1;
    }
    function F(e) {
      return (
        e != null &&
        K(e).some(function (e) {
          return d(e).some(function (e) {
            var t = e.__typename;
            return M.includes(t);
          });
        })
      );
    }
    function O(e) {
      return e == null
        ? !1
        : j(e).some(function (e) {
            return d(e.view_model).some(W);
          });
    }
    function B(e) {
      var t = 0;
      for (var n of [].concat(
        e.sections,
        (r = e.footer_sections) != null ? r : [],
      )) {
        var r;
        t += d(n.view_model).filter(W).length;
      }
      return t >= 2;
    }
    function W(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIMuseConnectorActionCardPrimitive"
      );
    }
    function q(e) {
      return e == null
        ? !1
        : K(e).some(function (e) {
            return d(e).some(U);
          });
    }
    function U(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIBrowserTaskPrimitive"
      );
    }
    function V(e) {
      return e == null
        ? !1
        : K(e).some(function (e) {
            return d(e).some(G);
          });
    }
    function H(e) {
      var t,
        n = e.sections;
      if (
        n.length !== 1 ||
        ((t = e.footer_sections) != null ? t : []).length > 0 ||
        ge(e) ||
        e.streaming_action != null
      )
        return !1;
      var r = d(n[0].view_model);
      return r.length === 1 && z(r[0]);
    }
    function G(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAISpaceCardPrimitive"
      );
    }
    function z(e) {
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
    function j(e) {
      var t;
      return [].concat(
        X(e),
        ((t = e.nested_responses) != null ? t : []).flatMap(X),
      );
    }
    function K(e) {
      var t;
      return [].concat(
        j(e).map(function (e) {
          return e.view_model;
        }),
        [e].concat((t = e.nested_responses) != null ? t : []).flatMap(Q),
      );
    }
    function Q(e) {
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
    function X(e) {
      var t, n, r;
      return [].concat(
        (t = e.sections) != null ? t : [],
        (n = e.footer_sections) != null ? n : [],
        ((r = e.embedded_screens) != null ? r : []).flatMap(Y),
      );
    }
    function Y(e) {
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
    function J(e) {
      return e == null
        ? !1
        : j(e).some(function (e) {
            return d(e.view_model).some(Z);
          });
    }
    function Z(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAISecureCredentialRequestPrimitive"
      );
    }
    function ee(e) {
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
    function te(e) {
      return e.embedded_screens == null || e.embedded_screens.length === 0
        ? e
        : babelHelpers.extends({}, e, { embedded_screens: void 0 });
    }
    function ne(e) {
      var t = ae(oe(e)),
        n = t.flatMap(function (e) {
          var t;
          return (t = e.sources) != null ? t : [];
        });
      return n.length === 0 || re(e)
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
    function re(e) {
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
    function oe(e) {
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
    function ae(e) {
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
    function ie(e) {
      var t = e.footer_sections,
        n = e.sections,
        r = Array.isArray(t) ? t : [];
      return [].concat(n, r).some(function (e) {
        return se(e) != null;
      })
        ? babelHelpers.extends({}, e, {
            footer_sections: Array.isArray(t) ? t.map(le) : t,
            sections: n.map(le),
          })
        : e;
    }
    function le(e) {
      var t = se(e);
      return t == null
        ? e
        : babelHelpers.extends({}, e, {
            view_model: {
              __typename: "GenAISingleLayoutViewModel",
              primitive: t,
            },
          });
    }
    function se(e) {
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
          if (ue(t)) return t;
        }
        return null;
      })(e);
    }
    function ue(e) {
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
    function ce(e) {
      var t = e.sections,
        n = t.map(de),
        r = new Map();
      n.forEach(function (e, t) {
        if (e != null) {
          var o = r.get(e.browser_task_id),
            a = o != null ? n[o] : null;
          (a == null || me(e, a)) && r.set(e.browser_task_id, t);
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
    function de(e) {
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
    function me(e, t) {
      var n,
        r,
        o = (n = e.version) != null ? n : 0,
        a = (r = t.version) != null ? r : 0;
      return o !== a ? o > a : pe(e) >= pe(t);
    }
    function pe(e) {
      var t,
        n = Number((t = e.updated_at_ms) != null ? t : 0);
      return Number.isFinite(n) ? n : 0;
    }
    function _e(e) {
      var t;
      if (e == null || ge(e)) return !1;
      var n = [].concat(e.sections, (t = e.footer_sections) != null ? t : []);
      return n.length > 0 && n.every(he);
    }
    function fe(e) {
      var t = !1;
      for (var n of [].concat(
        e.sections,
        (r = e.footer_sections) != null ? r : [],
      )) {
        var r,
          o = n.view_model;
        if (Ce(o)) return !1;
        for (var a of d(o))
          if (ve(a)) t = !0;
          else if (!Se(a)) return !1;
      }
      return t;
    }
    function ge(e) {
      var t, n;
      return (
        ((t = e.nested_responses) != null ? t : []).length > 0 ||
        ((n = e.embedded_screens) != null ? n : []).length > 0
      );
    }
    function he(e) {
      var t = d(e.view_model);
      return t.length > 0 && t.every(ye);
    }
    function ye(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIBotProgressStatusPrimitive" &&
        e.is_in_progress === !1
      );
    }
    function Ce(e) {
      return e == null
        ? !1
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAIRichListItemLayoutViewModel"
          ? !0
          : be(e);
    }
    function be(e) {
      return (((typeof e == "object" && e !== null) ||
        typeof e == "function") &&
        e.__typename === "GenAIMultipleResponseLayoutViewModel") ||
        (((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAIRichListItemLayoutViewModel")
        ? !1
        : !("primitive" in e) && !("primitives" in e);
    }
    function ve(e) {
      return (
        ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIBotProgressStatusPrimitive"
      );
    }
    function Se(e) {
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
      (l.canDisplayUnifiedResponse = g),
      (l.isUnifiedResponseVisible = h),
      (l.isImagineResponse = C),
      (l.isImagineOnlyResponse = b),
      (l.isReadyImagine = S),
      (l.isQuotaUpsellResponse = R),
      (l.trailingBrowserTaskId = E),
      (l.hasUnifiedResponseContent = k),
      (l.hasEveryUnifiedViewModel = I),
      (l.hasWalkableUnifiedSections = T),
      (l.isSoleBrowserTaskCardResponse = P),
      (l.getQuotaUpsellBenefitType = N),
      (l.MEDIA_PRIMITIVE_TYPENAMES = M),
      (l.buildUnifiedResponseFromRawData = w),
      (l.unifiedResponseHasMediaContent = A),
      (l.unifiedResponseHasAnyMedia = F),
      (l.unifiedResponseHasConnectorActionCard = O),
      (l.hasMultipleConnectorActionCards = B),
      (l.unifiedResponseHasBrowserTaskCard = q),
      (l.unifiedResponseHasSpaceCard = V),
      (l.isSoleSpaceCardResponse = H),
      (l.getAllSections = j),
      (l.getForwardedViewModels = K),
      (l.unifiedResponseHasSecureCredentialRequest = J),
      (l.isSecureCredentialRequest = Z),
      (l.getMetaAiEmbeddedSources = ee),
      (l.stripEmbeddedScreens = te),
      (l.withEmbeddedSourcesSection = ne),
      (l.withLoneLandscapeImagesInSingleLayout = ie),
      (l.highestVersionBrowserTasks = ce),
      (l.isSettledProgressStatusOnly = _e),
      (l.isProgressStatusOnly = fe),
      (l.hasNestedOrEmbeddedContent = ge),
      (l.isUnreadableLayout = be));
  },
  98,
);
