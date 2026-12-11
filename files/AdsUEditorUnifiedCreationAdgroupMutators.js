__d(
  "AdsUEditorUnifiedCreationAdgroupMutators",
  [
    "AdCampaignDestination",
    "AdsAPIAdgroupCallToActionValueRecord",
    "AdsAPIAdgroupPaths",
    "AdsAPIAdgroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAdgroupCreativeAssetGroupsSpecMutators",
    "AdsAdgroupRecordAccessors",
    "AdsAdgroupSemanticFields",
    "AdsAdgroupTypeUtils",
    "AdsAssetFeedFieldUtils",
    "AdsAssetFeedMutationUtils",
    "AdsAssetFeedUtils",
    "AdsAutomaticFlowUtils",
    "AdsBrandAwarenessUtils",
    "AdsChildAttachmentsUtils",
    "AdsDLOLanguageMutators",
    "AdsDynamicAdCustomizationLanguageMutators",
    "AdsDynamicAdsUtils",
    "AdsGetStandardTemplateDefaultJSONWithDestination",
    "AdsInstagramBrandedContentUtils",
    "AdsInstagramConstants",
    "AdsMessengerConstants",
    "AdsMutators",
    "AdsPWM",
    "AdsPageStore",
    "AdsUEditorAdgroupAssetFeedMutators",
    "AdsUEditorAdgroupChildAttachmentsMutators",
    "AdsUEditorCallToActionMutators",
    "AdsUEditorInstagramUtils",
    "AdsUEditorMessagingAppsAdgroupMutators",
    "AdsUEditorMessagingDestinationUtils",
    "AdsUEditorUnifiedCreationAwarenessUtils",
    "AdsUEditorUnifiedCreationUtils",
    "AdsUnifiedCreativeAPIFields",
    "AdsWebsiteExtensionTypeUtils",
    "AdsWhatsAppConstants",
    "AdsWhatsAppUtils",
    "ApiAdObjectTypes",
    "ApiDynamicCreativeOptimizationTypes",
    "CTXTemplateIdPendingStampUtils",
    "CallPromptFeatureGating",
    "ClickToMessageCTDFeatureGating",
    "ClickToMessageCTMAdoptionFeatureGating",
    "ClickToMessagingStrings",
    "adsAssetFeedGetCallToActionValue",
    "gkx",
    "immutable",
    "isFalsey",
    "isStringNullOrEmpty",
    "isTruthy",
    "justknobx",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      try {
        return r("justknobx")._("9240") && r("gkx")("30655");
      } catch (e) {
        return !1;
      }
    }
    function s(e, t) {
      if (!t) {
        var n = function (t) {
          return r(
            "AdsAdgroupRecordAccessors",
          ).creative.page_welcome_message.delete(t);
        };
        return r("justknobx")._("9139")
          ? o("AdsPWM").writePWMJSONChecked(
              i.id,
              1,
              e,
              n,
              "DESTINATION_CHANGE",
              !1,
              "creative",
            )
          : n(e);
      }
      return e;
    }
    var u = "MESSENGER",
      c = "WHATSAPP",
      d = "INSTAGRAM_DIRECT",
      m = "MESSAGE_PAGE",
      p = "WHATSAPP_MESSAGE",
      _ = "INSTAGRAM_MESSAGE",
      f = function (t) {
        var e = t.adgroup,
          n = t.campaignGroupPromotedPageID,
          a = t.destinationType,
          i = t.isExistingPostAd,
          l = t.isL1MultiDestination,
          s = t.objective,
          d = t.page,
          _ = t.promotedObjectType,
          f = t.specPlugin,
          h = t.welcomeMessage,
          y =
            a !==
            r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_WHATSAPP,
          b = y ? m : p;
        o("CallPromptFeatureGating").eligibleForCallPromptUpdateCTA(
          b,
          d,
          s,
          h,
          "AdsUEditorUnifiedCreationAdgroupMutators.setMultiDestinationCTAFields",
        ) && (b = "CONTACT_US");
        var v = y ? u : c,
          S = o("AdsMutators").chain(
            function (e) {
              return i
                ? e
                : o("AdsUEditorCallToActionMutators").setCallToAction({
                    callToActionType: b,
                    pages: null,
                    cachedCallToActionLink: null,
                    adgroup: e,
                    campaignGroupPromotedPageID: n,
                    objective: s,
                    promotedObjectType: _,
                    specPlugin: f,
                  });
            },
            function (e) {
              return i
                ? e
                : o(
                    "AdsUEditorCallToActionMutators",
                  ).setCallToActionValueAppDestination(e, f, v);
            },
            function (e) {
              return !i && y
                ? o("AdsUEditorCallToActionMutators").setCallToActionLink({
                    link: o("AdsMessengerConstants").EMPTY_MESSENGER_LINK,
                    adgroup: e,
                    specPlugin: f,
                  })
                : e;
            },
            function (e) {
              return !i &&
                !o("AdsUEditorUnifiedCreationUtils").isMultiDestinationPAC(e)
                ? r("AdsAdgroupSemanticFields").linkURL.set(
                    f,
                    e,
                    y
                      ? o("AdsMessengerConstants").EMPTY_MESSENGER_LINK
                      : o("AdsWhatsAppConstants").WHATSAPP_API_LINK,
                  )
                : e;
            },
            r(
              "AdsAdgroupRecordAccessors",
            ).creative.asset_feed_spec.additional_data.is_click_to_message.set(
              !0,
            ),
            function (e) {
              return r(
                "AdsAdgroupRecordAccessors",
              ).creative.asset_feed_spec.optimization_type.set(
                o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e)
                  ? r("ApiDynamicCreativeOptimizationTypes").PLACEMENT
                  : r("ApiDynamicCreativeOptimizationTypes")
                      .DOF_MESSAGING_DESTINATION,
                e,
              );
            },
            function (e) {
              return $(e, f);
            },
            function (e) {
              return P(e, s, f);
            },
            function (e) {
              return C(e, a, null, n);
            },
            function (e) {
              return o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e)
                ? o(
                    "AdsUEditorAdgroupAssetFeedMutators",
                  ).removeMissingAdlabelsFromCustomizationRules(e)
                : e;
            },
            function (e) {
              return l
                ? A(
                    e,
                    o(
                      "AdsUEditorUnifiedCreationAwarenessUtils",
                    ).getLinkFromMessageType(a),
                  )
                : e;
            },
            function (e) {
              return l && o("AdsAutomaticFlowUtils").isIGExistingPostAd(e)
                ? g(e, a)
                : e;
            },
          );
        return S(e);
      };
    function g(e, t) {
      var n = e;
      return (
        (n = r(
          "AdsAdgroupRecordAccessors",
        ).creative.call_to_action.value.app_destination.set(
          o(
            "AdsUEditorUnifiedCreationAwarenessUtils",
          ).getToplineMessageTypeForMD(t),
          n,
        )),
        (n = r(
          "AdsAdgroupRecordAccessors",
        ).creative.call_to_action.value.link.set(
          o("AdsUEditorUnifiedCreationAwarenessUtils").getLinkFromMessageType(
            t,
          ),
          n,
        )),
        r("AdsAdgroupRecordAccessors").creative.call_to_action.type.set(
          o(
            "AdsUEditorUnifiedCreationAwarenessUtils",
          ).getCallToActionTypeFromMessageType(t),
          n,
        )
      );
    }
    function h(e) {
      switch (e) {
        case r("AdCampaignDestination").MESSAGING_MESSENGER_WHATSAPP:
          return [!0, !0, !1];
        case r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_MESSENGER:
          return [!0, !1, !0];
        case r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_WHATSAPP:
          return [!1, !0, !0];
        case r("AdCampaignDestination")
          .MESSAGING_INSTAGRAM_DIRECT_MESSENGER_WHATSAPP:
          return [!0, !0, !0];
        case r("AdCampaignDestination").MESSENGER:
          return [!0, !1, !1];
        case r("AdCampaignDestination").INSTAGRAM_DIRECT:
          return [!1, !1, !0];
        case r("AdCampaignDestination").WHATSAPP:
          return [!1, !0, !1];
        default:
          return [!0, !0, !1];
      }
    }
    function y(e, t, n) {
      var r = 0,
        o = 0,
        a = e ? 1 : 0;
      return (t && ((r = a), a++), n && (o = a), [r, o]);
    }
    function C(e, t, n, r) {
      var o = h(t),
        a = o[0],
        i = o[1],
        l = o[2];
      return L(e, a, i, l, n, r);
    }
    function b(e, t, n) {
      return (
        r("observeRuntimeType")(
          n,
          "AdsUEditorUnifiedCreationAdgroupMutators.setMessengerCTAInAssetFeed.ctaType",
        ),
        e
          .setIn([t, "type"], n)
          .setIn([t, "value", "app_destination"], u)
          .setIn(
            [t, "value", "link"],
            o("AdsMessengerConstants").EMPTY_MESSENGER_LINK,
          )
      );
    }
    function v(e, t, n) {
      return e
        .setIn([t, "type"], n)
        .setIn([t, "value", "app_destination"], c)
        .setIn([t, "value", "link"], o("AdsWhatsAppUtils").getDefaultCTALink())
        .deleteIn([t, "value", "app_link"]);
    }
    function S(e, t, n, a, i) {
      var l = e
          .setIn([t, "type"], n)
          .setIn([t, "value", "app_destination"], d)
          .setIn([t, "value", "link"], "https://www.instagram.com"),
        s = i;
      if (s == null) {
        var u;
        s =
          (u = a.creative) == null || (u = u.object_story_spec) == null
            ? void 0
            : u.page_id;
      }
      if (s != null) {
        var c,
          m,
          p = r("AdsPageStore").getLoadObject(s).getValue(),
          _ =
            (c =
              p == null || (m = p.connected_instagram_account) == null
                ? void 0
                : m.user_igid) != null
              ? c
              : "",
          f = o("AdsUEditorInstagramUtils").getAppLinkForInstagramDirect(_);
        l = l.setIn([t, "value", "app_link"], f);
      }
      return l;
    }
    function R(e, t, n, o, a, i, l) {
      (r("observeRuntimeType")(
        a,
        "AdsUEditorUnifiedCreationAdgroupMutators.updateExistingCTATypes.callToActionType",
      ),
        r("observeRuntimeType")(
          o,
          "AdsUEditorUnifiedCreationAdgroupMutators.updateExistingCTATypes.hasInstagramCTA",
        ));
      var s = a === m || a === p,
        u = e;
      if ((t && (u = u.setIn([0, "type"], a)), n)) {
        var c = s ? p : a;
        u = u.setIn([i, "type"], c);
      }
      if (o) {
        var d = s ? _ : a;
        u = u.setIn([l, "type"], d);
      }
      return u;
    }
    function L(e, t, n, a, i, l) {
      var s,
        u = r("immutable").List(),
        c = r("immutable").List(
          (s = e.creative) == null || (s = s.asset_feed_spec) == null
            ? void 0
            : s.call_to_actions,
        ),
        d =
          r("isFalsey")(i) ||
          o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e) ||
          c.size === 0,
        f = B(e, i, c.size),
        g = d ? u : c,
        h = y(t, n, a),
        C = h[0],
        L = h[1];
      if (d) {
        if (t) {
          var E = f ? i : m;
          g = b(g, u.size, E);
        }
        if (n) {
          var k = f ? i : p,
            I = u.size + C;
          g = v(g, I, k);
        }
        if (a) {
          var T = f ? i : _;
          g = S(g, u.size + L, T, e, l);
        }
      } else g = R(g, t, n, a, i, C, L);
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.call_to_actions.set(g, e);
    }
    function E(e, t, n) {
      var a,
        i = r("immutable").List(
          (a = e.creative) == null || (a = a.asset_feed_spec) == null
            ? void 0
            : a.call_to_actions,
        );
      if (i.isEmpty()) return e;
      var l = i.findIndex(function (e) {
        var t = e.get("value");
        return (
          t instanceof r("immutable").Map &&
          t.get("app_destination") === "INSTAGRAM_DIRECT"
        );
      });
      if (l < 0) return e;
      var s;
      return (
        r("isStringNullOrEmpty")(n)
          ? (s =
              i == null
                ? void 0
                : i
                    .deleteIn([l, "value", "app_link"])
                    .deleteIn([l, "value", "whatsapp_number"]))
          : (s =
              i == null
                ? void 0
                : i
                    .setIn(
                      [l, "value", "app_link"],
                      o(
                        "AdsUEditorInstagramUtils",
                      ).getAppLinkForInstagramDirect(n),
                    )
                    .deleteIn([l, "value", "whatsapp_number"])),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.call_to_actions.set(s, e)
      );
    }
    function k(e) {
      return r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.delete(e);
    }
    function I(e) {
      return o("AdsUEditorMessagingDestinationUtils").isMultiDestination(e)
        ? o("ClickToMessagingStrings").DEFAULT_HEADLINE.toString()
        : e === r("AdCampaignDestination").WHATSAPP
          ? o("AdsWhatsAppConstants").DEFAULT_HEADLINE.toString()
          : e === r("AdCampaignDestination").INSTAGRAM_DIRECT &&
              o("ClickToMessageCTDFeatureGating").shouldShowCTDCustomHeadline()
            ? o("AdsInstagramConstants").DEFAULT_HEADLINE.toString()
            : o("AdsMessengerConstants").DEFAULT_HEADLINE.toString();
    }
    function T(e, t, n) {
      var r = I(t);
      return D(e, n, r);
    }
    function D(e, t, n) {
      if (o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e)) return e;
      if (o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e))
        return o("AdsAssetFeedMutationUtils").setAssetFieldAtIndex(
          e,
          t,
          r("AdsUnifiedCreativeAPIFields").headline,
          0,
          "text",
          n,
        );
      var a = e;
      if (o("AdsAPIAdgroupRecordUtils").isCreativeAssetGroupingsAd(e)) {
        var i = { text: n, text_type: "headline" };
        a = o(
          "AdsAdgroupCreativeAssetGroupsSpecMutators",
        ).setTextSpecWithTypeAtIndex(e, 0, i, 0, "headline", t);
      }
      return r("AdsAdgroupSemanticFields").headline.set(t, a, n);
    }
    function x(e, t) {
      if (o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e))
        return o("AdsAssetFeedMutationUtils").setAssetFieldAtIndex(
          e,
          t,
          r("AdsUnifiedCreativeAPIFields").headline,
          0,
          "text",
          "",
        );
      var n = e;
      if (o("AdsAPIAdgroupRecordUtils").isCreativeAssetGroupingsAd(n)) {
        var a,
          i,
          l =
            (a =
              (i = n.creative_asset_groups_spec) == null ||
              (i = i.toJS()) == null
                ? void 0
                : i.groups) != null
              ? a
              : [];
        l.forEach(function (e, t) {
          var r = e.texts;
          r != null &&
            ((r = r.filter(function (e) {
              return e.text_type !== "headline";
            })),
            (n = o(
              "AdsAdgroupCreativeAssetGroupsSpecMutators",
            ).setSpecsInCagGroup(n, t, r, "texts")));
        });
      }
      return r("AdsAdgroupSemanticFields").headline.delete(t, n);
    }
    function $(e, t) {
      var n;
      return (n = o("AdsUEditorInstagramUtils").getApplink(e)) != null &&
        n.startsWith("instagram://direct")
        ? o("AdsUEditorCallToActionMutators").deleteCallToActionValueAppLink(
            e,
            t,
          )
        : e;
    }
    function P(e, t, n) {
      var a,
        i =
          (a = e.creative) == null ||
          (a = a.object_story_spec) == null ||
          (a = a.link_data) == null ||
          (a = a.call_to_action) == null ||
          (a = a.value) == null
            ? void 0
            : a.app_destination_page_id;
      return t === r("AdsAPIObjectives").MESSAGES && i
        ? o(
            "AdsUEditorCallToActionMutators",
          ).deleteCallToActionValueAppDestinationPageID(e, n)
        : e;
    }
    function N(e, t, n, a) {
      return (
        (n === r("AdsAPIObjectives").MESSAGES || a === !0) &&
        !r("isStringNullOrEmpty")(t) &&
        !o("AdsChildAttachmentsUtils").isCarouselAd(e) &&
        !o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e) &&
        !o("AdsAdgroupTypeUtils").isVideoAd(e)
      );
    }
    function M(e, t, n, o, a) {
      return N(e, t, n, a)
        ? r("AdsAdgroupSemanticFields").imageHash.set(o, e, t)
        : e;
    }
    function w(e, t, n, o, a) {
      return N(e, t, n, a)
        ? r("AdsAdgroupSemanticFields").message.set(o, e, t)
        : e;
    }
    function A(e, t) {
      var n,
        a =
          (n = e.creative) == null || (n = n.asset_feed_spec) == null
            ? void 0
            : n.link_urls;
      if (a != null) {
        r("immutable").List.isList(a) || (a = r("immutable").fromJS(a));
        var i = o("AdsAssetFeedFieldUtils").getDefaultAssetIndex(
          e,
          "link_urls",
        );
        return (
          (a = a.update(i, function (e) {
            return e.update("website_url", function (e) {
              return t;
            });
          })),
          r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.link_urls.set(
            a,
            e,
          )
        );
      }
      return e;
    }
    function F(e, t) {
      if (o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e)) {
        var n,
          a = o(
            "AdsUEditorMessagingDestinationUtils",
          ).getAppDestinationsFromCampaignDestination(t);
        return r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.call_to_actions.set(
          (n = r(
            "AdsAdgroupRecordAccessors",
          ).creative.asset_feed_spec.call_to_actions.get(e)) == null
            ? void 0
            : n.filter(function (t, n) {
                var o = r("adsAssetFeedGetCallToActionValue")(
                  e,
                  n,
                  "app_destination",
                );
                return o != null && a.includes(o);
              }),
          e,
        );
      }
      return e;
    }
    function O(e) {
      return e !== m && e !== p && e !== _;
    }
    function B(e, t, n) {
      return (
        r("isTruthy")(t) &&
        O(t) &&
        (o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e) || n === 0)
      );
    }
    function W(e) {
      var t = r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.call_to_actions.get(e),
        n =
          t == null
            ? void 0
            : t.findIndex(function (n, r) {
                var o;
                return (
                  t.getIn([r, "type"]) ===
                  ((o = e.creative) == null ||
                  (o = o.asset_feed_spec) == null ||
                  (o = o.call_to_action_types) == null
                    ? void 0
                    : o.first())
                );
              });
      if (n != null) {
        var o = r("adsAssetFeedGetCallToActionValue")(e, n, "link");
        if (o != null) return A(e, o);
      }
      return e;
    }
    function q(e, t) {
      var n = r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.call_to_actions.get(e),
        o =
          n == null
            ? void 0
            : n.map(function (e, t) {
                return n.getIn([t, "type"]);
              }),
        a = null;
      return (
        o != null &&
        o.find(function (e) {
          return e === m;
        })
          ? (a = m)
          : o != null &&
              o.find(function (e) {
                return e === p;
              })
            ? (a = p)
            : o != null &&
              o.find(function (e) {
                return e === _;
              }) &&
              (a = _),
        a != null
          ? babelHelpers.extends({}, t, { call_to_action_types: [a] })
          : t
      );
    }
    function U(e) {
      var t = e;
      return (
        o(
          "AdsUEditorUnifiedCreationUtils",
        ).isMultiDestinationMessagingFromAdSpec(e) &&
          (t = o("AdsMutators").chain(
            r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
              .additional_data.delete,
            r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
              .call_to_actions.delete,
            r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
              .optimization_type.delete,
          )(t)),
        (t = o("AdsAssetFeedUtils").hasPlacementCustomizationFromRecord(e)
          ? o(
              "AdsUEditorAdgroupAssetFeedMutators",
            ).removeMissingAdlabelsFromCustomizationRules(t)
          : t),
        t
      );
    }
    function V(e) {
      if (e == null)
        return { enableAIGenIcebreakers: !1, existingAIGenIcebreakers: null };
      try {
        var t = JSON.parse(e),
          n = t == null ? void 0 : t.ai_generated_icebreaker_toggle_enabled;
        if (n === !0) {
          var r;
          return {
            enableAIGenIcebreakers: !0,
            existingAIGenIcebreakers: {
              icebreakers:
                t == null ||
                (r = t.text_format) == null ||
                (r = r.message) == null
                  ? void 0
                  : r.ice_breakers,
              modelVersion:
                t == null ? void 0 : t.ai_gen_conversation_model_version,
            },
          };
        }
      } catch (e) {
        return { enableAIGenIcebreakers: !1, existingAIGenIcebreakers: null };
      }
      return { enableAIGenIcebreakers: !1, existingAIGenIcebreakers: null };
    }
    function H(e, t) {
      var n = e;
      return (
        (n = o(
          "AdsUEditorAdgroupChildAttachmentsMutators",
        ).mutateChildAttachments(t, n, function (e) {
          return e
            .deleteIn(["link"])
            .deleteIn(["call_to_action", "value"])
            .deleteIn(["call_to_action", "type"])
            .deleteIn(["name"]);
        })),
        n
      );
    }
    function G(e, t) {
      var n = e;
      if (o("AdsAssetFeedUtils").isPACAdgroupFromRecord(n))
        return (
          (n = o(
            "AdsUEditorMessagingAppsAdgroupMutators",
          ).clearAFSMessagingAppsCallToActionsFields(n)),
          n
        );
      var a = r("AdsAdgroupSemanticFields").callToActionValue.get(t, n);
      if (a != null && a instanceof r("immutable").Map) {
        var i = a.delete("app_destination").delete("app_link").delete("link");
        n = r("AdsAdgroupSemanticFields").callToActionValue.set(t, n, i);
      }
      return n;
    }
    function z(e, t) {
      var n = e;
      return o("AdsAssetFeedUtils").isPACAdgroupFromRecord(n)
        ? ((n = o(
            "AdsUEditorMessagingAppsAdgroupMutators",
          ).clearAFSMessagingAppsCallToActionsFields(n)),
          n)
        : ((n = r("AdsAdgroupSemanticFields").callToActionType.delete(t, n)),
          n);
    }
    function j(t, n, a, i, l, s, u, c) {
      var d;
      if (
        !(
          (o("AdsBrandAwarenessUtils").isBrandObjective(l) && i) ||
          o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).isEligibleForCTXL1EngagementVideoViews(u, l) ||
          o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).isEligibleForCTXL1EngagementPostEngagement(c, l)
        )
      )
        return r("observeRuntimeType")(
          t,
          "AdsUEditorUnifiedCreationAdgroupMutators.clearMessagingAppsFields.return",
        );
      var m = t;
      return (
        o("AdsAssetFeedUtils").isDofMessagingDestinationAdgroupFromSpec(m) &&
          (m = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.delete(
            m,
          )),
        (m = G(m, n)),
        (m = z(m, n)),
        a && (m = H(m, n)),
        (m = Z(m, e() ? "DESTINATION_CHANGE" : null)),
        (m = x(m, n)),
        s !== !1 &&
          (m = m.withMutations(function (e) {
            return e.deleteIn(
              r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.LINK_DATA.LINK,
            );
          })),
        ((d = m.creative) == null || (d = d.branded_content) == null
          ? void 0
          : d.promoted_page_id) != null &&
          (m = r(
            "AdsAdgroupRecordAccessors",
          ).creative.branded_content.promoted_page_id.delete(m)),
        (m = o("AdsAssetFeedUtils").hasPlacementCustomizationFromRecord(t)
          ? o(
              "AdsUEditorAdgroupAssetFeedMutators",
            ).removeMissingAdlabelsFromCustomizationRules(m)
          : m),
        r("observeRuntimeType")(
          m,
          "AdsUEditorUnifiedCreationAdgroupMutators.clearMessagingAppsFields.return",
        )
      );
    }
    function K(e, t, n, a, i) {
      var l = e,
        s = o(
          "AdsUEditorUnifiedCreationAwarenessUtils",
        ).messageTypeStringToAdCampaignDestinationType(n);
      if (o("AdsAutomaticFlowUtils").isIGExistingPostAd(e) && s != null)
        return g(l, s);
      var u =
        r("AdsAdgroupSemanticFields").callToActionValue.get(t, l) ||
        o(
          "AdsAPIAdgroupCallToActionValueRecord",
        ).createEmptyCallToActionValueFromAdgroup(l);
      return (
        (u = u.set("app_destination", n)),
        n !== "INSTAGRAM_DIRECT" && (u = u.set("link", a)),
        (l = r("AdsAdgroupSemanticFields").callToActionValue.set(t, l, u)),
        r("AdsAdgroupSemanticFields").callToActionType.set(t, l, i)
      );
    }
    function Q(e, t, n, r, a, l) {
      return r != null
        ? o("AdsPWM").writePWMJSONChecked(i.id, e, t, n, r, a, l)
        : n(t);
    }
    function X(e, t, n) {
      var a, i, l;
      if (o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e)) return Y(e, t, n);
      var s = e,
        u =
          (a = s.creative) == null || (a = a.object_story_spec) == null
            ? void 0
            : a.video_data,
        c =
          (i = s.creative) == null || (i = i.object_story_spec) == null
            ? void 0
            : i.link_data,
        d =
          (l = s.creative) == null || (l = l.object_story_spec) == null
            ? void 0
            : l.photo_data;
      if (
        o("AdsWebsiteExtensionTypeUtils").isWhatsAppExtensionTypeSelected(e) ||
        o("AdsWebsiteExtensionTypeUtils").isMessengerExtensionTypeSelected(e) ||
        o("AdsWebsiteExtensionTypeUtils").isInstagramExtensionTypeSelected(e)
      ) {
        if (o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e))
          return (
            (s = Q(
              2,
              s,
              function (e) {
                return r(
                  "AdsAdgroupRecordAccessors",
                ).creative.page_welcome_message.set(t, e);
              },
              n,
              t,
              "creative",
            )),
            o("CTXTemplateIdPendingStampUtils").markPageWelcomeMessageWritten(
              e.id,
              t,
            ),
            s
          );
        if (o("AdsDynamicAdsUtils").isDynamicAd(e))
          return (
            (s = Q(
              3,
              s,
              function (e) {
                return r(
                  "AdsAdgroupRecordAccessors",
                ).creative.object_story_spec.template_data.page_welcome_message.set(
                  t,
                  e,
                );
              },
              n,
              t,
              "template",
            )),
            o("CTXTemplateIdPendingStampUtils").markPageWelcomeMessageWritten(
              e.id,
              t,
            ),
            s
          );
      }
      return (
        u &&
          ((s = Q(
            4,
            s,
            function (e) {
              return r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.page_welcome_message.set(
                t,
                e,
              );
            },
            n,
            t,
            "video",
          )),
          o("CTXTemplateIdPendingStampUtils").markPageWelcomeMessageWritten(
            e.id,
            t,
          )),
        c &&
          ((s = Q(
            5,
            s,
            function (e) {
              return r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.page_welcome_message.set(
                t,
                e,
              );
            },
            n,
            t,
            "link",
          )),
          o("CTXTemplateIdPendingStampUtils").markPageWelcomeMessageWritten(
            e.id,
            t,
          )),
        d &&
          ((s = Q(
            6,
            s,
            function (e) {
              return r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.photo_data.page_welcome_message.set(
                t,
                e,
              );
            },
            n,
            t,
            "photo",
          )),
          o("CTXTemplateIdPendingStampUtils").markPageWelcomeMessageWritten(
            e.id,
            t,
          )),
        s
      );
    }
    function Y(e, t, n) {
      return (
        o("CTXTemplateIdPendingStampUtils").markPageWelcomeMessageWritten(
          e.id,
          t,
        ),
        Q(
          7,
          e,
          function (e) {
            return r(
              "AdsAdgroupRecordAccessors",
            ).creative.asset_feed_spec.additional_data.page_welcome_message.set(
              t,
              e,
            );
          },
          n,
          t,
          "assetFeed",
        )
      );
    }
    function J(e, t, n, a, i) {
      var l = o("AdsWebsiteExtensionTypeUtils").getSelectedMessageExtensiontype(
          e,
        ),
        s = o("AdsAPIAdgroupRecordUtils").getPageID(e, n),
        u = JSON.stringify(
          r("AdsGetStandardTemplateDefaultJSONWithDestination")(
            s,
            t,
            void 0,
            null,
            null,
            l,
          ),
        );
      return a === !0 ? Y(e, u, i) : X(e, u, i);
    }
    function Z(e, t) {
      if (o("AdsAssetFeedUtils").isPACAdgroupFromRecord(e))
        return Q(
          8,
          e,
          function (e) {
            return r(
              "AdsAdgroupRecordAccessors",
            ).creative.asset_feed_spec.additional_data.page_welcome_message.delete(
              e,
            );
          },
          t,
          !1,
          "assetFeed",
        );
      var n = e;
      if (
        o("AdsWebsiteExtensionTypeUtils").isWhatsAppExtensionTypeSelected(e) ||
        o("AdsWebsiteExtensionTypeUtils").isMessengerExtensionTypeSelected(e) ||
        o("AdsWebsiteExtensionTypeUtils").isInstagramExtensionTypeSelected(e)
      ) {
        if (o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e))
          return (
            (n = Q(
              9,
              n,
              function (e) {
                return r(
                  "AdsAdgroupRecordAccessors",
                ).creative.page_welcome_message.delete(e);
              },
              t,
              !1,
              "creative",
            )),
            n
          );
        if (o("AdsDynamicAdsUtils").isDynamicAd(e))
          return (
            (n = Q(
              10,
              n,
              function (e) {
                return r(
                  "AdsAdgroupRecordAccessors",
                ).creative.object_story_spec.template_data.page_welcome_message.delete(
                  e,
                );
              },
              t,
              !1,
              "template",
            )),
            n
          );
      }
      return (
        (n = Q(
          11,
          n,
          function (e) {
            return r(
              "AdsAdgroupRecordAccessors",
            ).creative.object_story_spec.video_data.page_welcome_message.delete(
              e,
            );
          },
          t,
          !1,
          "video",
        )),
        (n = Q(
          12,
          n,
          function (e) {
            return r(
              "AdsAdgroupRecordAccessors",
            ).creative.object_story_spec.link_data.page_welcome_message.delete(
              e,
            );
          },
          t,
          !1,
          "link",
        )),
        (n = Q(
          13,
          n,
          function (e) {
            return r(
              "AdsAdgroupRecordAccessors",
            ).creative.object_story_spec.photo_data.page_welcome_message.delete(
              e,
            );
          },
          t,
          !1,
          "photo",
        )),
        n
      );
    }
    function ee(e, t) {
      var n,
        o = e,
        a =
          (n = o.creative) == null || (n = n.object_story_spec) == null
            ? void 0
            : n.video_data;
      return (
        a ||
          (o = o.setIn(
            r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.LINK_DATA.LINK,
            t,
          )),
        o
      );
    }
    function te(e, t, n) {
      if (o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e)) return e;
      var a = e;
      return ((a = r("AdsAdgroupSemanticFields").headline.set(n, a, t)), a);
    }
    function ne(e, t, n, r, a, i, l) {
      var s = o(
        "AdsUEditorAdgroupChildAttachmentsMutators",
      ).mutateChildAttachments(t, e, function (e) {
        return e
          .setIn(["link"], i)
          .setIn(["call_to_action", "type"], a)
          .setIn(["call_to_action", "value", "app_destination"], n)
          .setIn(["name"], l);
      });
      return (
        n !== "INSTAGRAM_DIRECT" &&
          (s = o(
            "AdsUEditorAdgroupChildAttachmentsMutators",
          ).mutateChildAttachments(t, s, function (e) {
            return e.setIn(["call_to_action", "value", "link"], r);
          })),
        s
      );
    }
    function re(e, t) {
      var n = e;
      return (
        o("AdsAPIAdgroupRecordUtils").isTemplateCreative(e)
          ? (n = o(
              "AdsDynamicAdCustomizationLanguageMutators",
            ).removeCustomizationRuleSpec(n))
          : (n = o("AdsDLOLanguageMutators").removeAdgroupTranslations(n, t)),
        n
      );
    }
    function oe(t, n, a, i, l, s, u, c, d, m, p, _) {
      var f, g, h;
      if (
        !(
          (o("AdsBrandAwarenessUtils").isBrandObjective(i) && a) ||
          o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).isEligibleForCTXL1EngagementVideoViews(p, i) ||
          o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).isEligibleForCTXL1EngagementPostEngagement(_, i) ||
          ((f = t.creative) == null ? void 0 : f.source_instagram_media_id) !=
            null
        )
      )
        return t;
      var y = t;
      return (
        (y = re(y, n)),
        o("AdsAssetFeedUtils").hasPlacementCustomizationFromRecord(t)
          ? ((y = D(y, n, m)),
            o(
              "AdsUEditorMessagingAppsAdgroupMutators",
            ).placementCustomizationAdToMessagingAppsLink(y, n, s, u, c, d))
          : (o("AdsAPIAdgroupRecordUtils").isExistingPostAd(y) ||
              (y = ee(y, d)),
            !l &&
              !o("AdsAssetFeedUtils").isTextOnlyDofAdgroupFromSpec(y) &&
              (y = te(y, m, n)),
            (y = K(y, n, s, u, c)),
            l && (y = ne(y, n, s, u, c, d, m)),
            (s === "INSTAGRAM_DIRECT" || s === "MESSENGER") &&
              (y = J(
                y,
                s === "INSTAGRAM_DIRECT"
                  ? r("AdCampaignDestination").INSTAGRAM_DIRECT
                  : r("AdCampaignDestination").MESSENGER,
                n,
                void 0,
                e() ? "DESTINATION_CHANGE" : null,
              )),
            ((g = y.creative) == null ? void 0 : g.branded_content) != null &&
              ((h = y.creative) == null || (h = h.branded_content) == null
                ? void 0
                : h.promoted_page_id) == null &&
              (y = o(
                "AdsInstagramBrandedContentUtils",
              ).setPromotedPageIDforL1Ads(y)),
            y)
      );
    }
    function ae(e, t, n, a, i, l, s) {
      var u,
        c = (u = o(
          "AdsUEditorUnifiedCreationAwarenessUtils",
        )).getToplineMessageTypeForMD(i),
        d = r("AdsAdgroupRecordAccessors").creative.object_type.set(
          r("ApiAdObjectTypes").SHARE,
          e,
        );
      return oe(
        d,
        t,
        n,
        a,
        !1,
        u.adCampaignDestinationTypeToString(c),
        u.getValueLinkFromMessageType(c, null),
        u.getCallToActionTypeFromMessageType(c),
        u.getLinkFromMessageType(c),
        u.getHeadlineFromMessageType(i),
        l,
        s,
      );
    }
    function ie(e) {
      var t,
        n =
          (t = e.creative) == null ||
          (t = t.media_sourcing_spec) == null ||
          (t = t.images) == null ||
          (t = t.first()) == null
            ? void 0
            : t.get("hash");
      return typeof n == "string" && r("isTruthy")(n) ? n : null;
    }
    function le(e, t) {
      var n = ie(e);
      return n == null ||
        !r("AdsAdgroupSemanticFields").imageHash.isSupported(t, e)
        ? e
        : r("AdsAdgroupSemanticFields").imageHash.set(t, e, n);
    }
    ((l.isPWMM11LaneOn = e),
      (l.maybeDeletePageWelcomeMessage = s),
      (l.setMultiDestinationCTAFields = f),
      (l.setCTAValues = C),
      (l.setInstagramValues = E),
      (l.deleteAssetFeedSpec = k),
      (l.updateDefaultHeadline = T),
      (l.deleteHeadline = x),
      (l.deleteAppLink = $),
      (l.deleteAppDestinationPageID = P),
      (l.preserveImageHash = M),
      (l.preserveMessage = w),
      (l.updateAssetFeedSpecLinkURL = A),
      (l.filterPacAfsCtaByAppDestination = F),
      (l.isCustomizedCTA = O),
      (l.initializeAFSLinkURLFromMultiDestCTAs = W),
      (l.initializeAFSCTATypeFromMultiDestCTAs = q),
      (l.cleanUpMessagingRelatedSpecForAwareness = U),
      (l.parseAIGenIcebreakersFromWelcomeMessage = V),
      (l.clearMessagingAppsFields = j),
      (l.setWelcomeMessageForAdgroup = X),
      (l.setDefaultPageWelcomeMessage = J),
      (l.clearPageWelcomeMessage = Z),
      (l.setMessagingAppFields = oe),
      (l.setToplineMessagingLinkDataForMultiDest = ae),
      (l.getPrimaryMultiDestImageHash = ie),
      (l.setToplineMessagingImageForMultiDest = le));
  },
  98,
);
