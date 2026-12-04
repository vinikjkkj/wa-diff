__d(
  "AdsUEditorAdgroupExistingPostCTACommonSelectors",
  [
    "AdsAPIAdgroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAppUtils",
    "AdsBulkValueUtils",
    "AdsCampaignRecordAccessors",
    "AdsEmptyUniformMixedBulkValueTypes",
    "AdsEmptyValue",
    "AdsExistingPostCTAProvider",
    "AdsExistingPostCTAUtils",
    "AdsExistingPostPreSelectSendMessageCTAProvider",
    "AdsExistingPostPreSelectedCTATypeProvider",
    "AdsExistingPostRemoveSmctaProvider",
    "AdsLoadObjectUtils",
    "AdsMessagingAdsMessengingPostsUpgradeCTAInDuplicationProvider",
    "AdsMessengerExistingPostPageWelcomeMessageDataProvider",
    "AdsPagePostProvider",
    "AdsPagePostUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorAdgroupExistingPostCTACommonSelectorsUtils",
    "AdsUEditorAdgroupPageSelectors",
    "AdsUEditorAdgroupSelectors",
    "AdsUEditorMessagingDestinationUtils",
    "AdsUEditorSelectors",
    "AdsUniformValue",
    "AdsWhatsAppUtils",
    "ClickToMessageAdoptionPerformanceLongTermHoldout",
    "LoadObject",
    "MessengerAdsExistingPostCTASelectorEligibilityTypedStore",
    "URI",
    "WebToXFeatureGating",
    "ads-lib-urllib",
    "adsAdgroupMessageTypeSelector",
    "adsCallToActionGetFBGEOUrlPrefix",
    "adsCreateDynamicSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsSimpleCreateSurfaceSelector",
    "adsUEditorAccountSelector",
    "adsUEditorODAXTranslatedObjectivesForSelectedAdgroupsSelector",
    "err",
    "gkx",
    "isFalsey",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = r("AdsPagePostProvider").toFluxSelector(),
      p = r("AdsPagePostProvider").toFluxStore(),
      _ = r("AdsExistingPostCTAProvider").toFluxSelector(),
      f = r("AdsExistingPostCTAProvider").toFluxStore(),
      g = r("AdsExistingPostPreSelectSendMessageCTAProvider").toFluxSelector(),
      h = r(
        "MessengerAdsExistingPostCTASelectorEligibilityTypedStore",
      ).fluxGetSelector(),
      y = r(
        "AdsMessengerExistingPostPageWelcomeMessageDataProvider",
      ).toFluxSelector(),
      C = r(
        "AdsMessagingAdsMessengingPostsUpgradeCTAInDuplicationProvider",
      ).toFluxSelector(),
      b =
        "The post associated with this ad is not available. It could be deleted, or you may not have permission to edit it. Select a different post or create a new ad.",
      v = (d = r("adsCreateSelector"))(
        [r("adsUEditorODAXTranslatedObjectivesForSelectedAdgroupsSelector")],
        function (t) {
          return o("AdsBulkValueUtils").getUniformValueOrDefault(
            t,
            r("AdsAPIObjectives").NONE,
          );
        },
        { name: i.id + ".objectiveSelector" },
      ),
      S = d(
        [
          o("AdsUEditorSelectors").adgroup.bulkByAccessorToJS(function (e) {
            var t;
            return (t = e.creative) == null ? void 0 : t.omnichannel_link_spec;
          }),
        ],
        function (t) {
          return o("AdsBulkValueUtils").getUniformValueOrDefault(t, null);
        },
        { name: i.id + ".omnichannelLinkSpecSelector" },
      ),
      R = r("adsCreateStoreSelector")(
        [f],
        function (t) {
          return f.getState().get(t);
        },
        { name: i.id + ".existingPostCTAStoreSelector" },
      ),
      L = d(
        [
          (u = o(
            "AdsUEditorAdgroupSelectors",
          )).adgroups.mapTransformPlainObject(
            (c = o("AdsAPIAdgroupRecordUtils")).getPagePostID,
          ),
          _,
        ],
        function (t, n) {
          return o(
            "AdsUEditorAdgroupExistingPostCTACommonSelectorsUtils",
          ).adgroupIDToExistingPostCTAValues(t, n);
        },
        { name: i.id + ".adgroupIDToExistingPostCTAValuesSelector" },
      ),
      E = d(
        [u.adgroups.mapTransformPlainObject(c.getInstagramPagePostID), _],
        function (t, n) {
          return o(
            "AdsUEditorAdgroupExistingPostCTACommonSelectorsUtils",
          ).adgroupIDToExistingPostCTAValues(t, n);
        },
        { name: i.id + ".adgroupIDToExistingInstagramPostCTAValuesSelector" },
      ),
      k = d(
        [
          u.adgroups.mapPlainObject(function (e) {
            var t;
            return (t = e.creative) == null ? void 0 : t.object_story_id;
          }),
        ],
        function (t) {
          return o(
            "AdsUEditorAdgroupExistingPostCTACommonSelectorsUtils",
          ).pagePostIDLogic(t);
        },
        { name: i.id + ".pagePostIDSelector" },
      ),
      I = r("adsCreateStoreSelector")(
        [p],
        function (t) {
          return p.getState().get(t);
        },
        { name: i.id + ".pagePostStoreSelector" },
      ),
      T = d(
        [I],
        function (t) {
          var e, n;
          if (t.hasError())
            return r("LoadObject").withError(r("err")(b), {
              creatorModuleID: i.id,
            });
          if (!t.hasValue())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(t, i.id),
            );
          var a = t.getValueEnforcing(),
            l = o("AdsPagePostUtils").getEffectivePagePostCallToAction(a),
            s = (e = l == null ? void 0 : l.type) != null ? e : "NO_BUTTON",
            u = s === "NO_BUTTON",
            c = u ? null : l == null ? void 0 : l.value.lead_gen_form_id,
            d = u ? "" : (l == null ? void 0 : l.value.link) || "",
            m = u ? null : l == null ? void 0 : l.value.app_destination,
            p =
              (n = o("AdsWhatsAppUtils").getCTADefaultingObject(
                a.post_cta_defaulting,
              )) == null
                ? void 0
                : n.cta;
          return r("LoadObject").withValue(
            {
              postCTALeadGenFormID: c,
              postCTALink: d,
              postCTAType: s,
              postCTAAppDestination: m,
              postCTADefaulting: p,
            },
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".postCTAValuesSelector" },
      ),
      D = d(
        [u.adgroups.mapTransformPlainObject(c.getPagePostID), m],
        function (t, n) {
          return t.filter(Boolean).map(function (e) {
            return n.get(e);
          });
        },
        { name: i.id + ".adgroupIDsToPostLoadObjectSelector" },
      ),
      x = d(
        [u.adgroups.mapTransformPlainObject(c.getPagePostID), m],
        function (t, n) {
          return t
            .filter(Boolean)
            .filter(function (e) {
              return o("AdsPagePostUtils").isPostLoaded(e);
            })
            .map(function (e) {
              return n.get(e);
            });
        },
        { name: i.id + ".adgroupIDsToPostWithCompleteIDSelector" },
      ),
      $ = d(
        [D],
        function (t) {
          return t.map(function (e) {
            return e.mapValue(function (e) {
              var t = o("AdsPagePostUtils").getEffectivePagePostCallToAction(e);
              return {
                postCTAType: (t == null ? void 0 : t.type) || "NO_BUTTON",
                postCTALeadGenFormID:
                  t == null ? void 0 : t.value.lead_gen_form_id,
                postCTALink: (t == null ? void 0 : t.value.link) || "",
                postAppLink: (t == null ? void 0 : t.value.app_link) || "",
              };
            });
          });
        },
        { name: i.id + ".adgroupIDsToPostCTAValuesSelector" },
      ),
      P = d(
        [I],
        function (t) {
          var e;
          if (t.hasError())
            return r("LoadObject").withError(r("err")(b), {
              creatorModuleID: i.id,
            });
          if (!t.hasValue())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(t, i.id),
            );
          var n = t.getValueEnforcing();
          return r("LoadObject").withValue(
            {
              postAttachmentType:
                ((e = n.attachments) == null ? void 0 : e.data[0].type) || "",
              postStatusType: n.status_type || "",
            },
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".postTypeSelector" },
      );
    function N(e) {
      return e == null
        ? void 0
        : e.mapValue(function (e) {
            var t;
            return {
              isLiveVideoPost:
                e.is_fb_live_videos === !0 || e.was_fb_live_videos === !0,
              postAttachmentType:
                ((t = e.attachments) == null || (t = t.data[0]) == null
                  ? void 0
                  : t.type) || "",
              postStatusType: e.status_type || "",
            };
          });
    }
    var M = d(
        [R, T],
        function (t, n) {
          return n.map(function (e) {
            var n = e.postCTALink,
              o = e.postCTAType,
              a,
              l;
            t && ((a = t.fieldCTA), (l = t.fieldLink));
            var s = l != null ? l : n,
              u = a || o;
            return r("LoadObject").withValue(
              { displayCTALink: s, displayCTAType: u },
              { creatorModuleID: i.id },
            );
          });
        },
        { name: i.id + ".displayCTAValuesSelector" },
      ),
      w = d(
        [L, $],
        function (t, n) {
          return n.map(function (e, n) {
            var o = t.get(n);
            return e.map(function (e) {
              var t = e.postCTALink,
                n = e.postCTAType,
                a,
                l;
              o && ((a = o.fieldCTA), (l = o.fieldLink));
              var s = l != null ? l : t,
                u = a || n;
              return r("LoadObject").withValue(
                { displayCTALink: s, displayCTAType: u },
                { creatorModuleID: i.id },
              );
            });
          });
        },
        { name: i.id + ".adgroupIDsToDisplayCTAValuesSelector" },
      ),
      A = d(
        [M, T, R],
        function (t, n, o) {
          return t.map(function (e) {
            var t = e.displayCTALink,
              a = e.displayCTAType;
            if (n.hasError())
              return r("LoadObject").withError(n.getErrorEnforcing(), {
                creatorModuleID: i.id,
              });
            if (n.isLoading() || (o && o.mutatingCTA))
              return r("LoadObject").loading({ creatorModuleID: i.id });
            var l = n.getValueEnforcing(),
              s = l.postCTAAppDestination,
              u = l.postCTADefaulting,
              c = l.postCTALeadGenFormID,
              d = l.postCTALink,
              m = l.postCTAType;
            return {
              displayCTALink: t,
              displayCTAType: a,
              postCTALeadGenFormID: c,
              postCTALink: d,
              postCTAType: m,
              postCTAAppDestination: s,
              postCTADefaulting: u,
            };
          });
        },
        { name: i.id + ".existingPostCTAObjectSelector" },
      ),
      F = d(
        [u.derivedPromotedObjectTypesMap],
        function (t) {
          return o("AdsBulkValueUtils").getUniformValueOrDefault(
            r("AdsUniformValue").create(Array.from(t.values())),
            null,
          );
        },
        { name: i.id + ".uniformCampaignPromotedObjectSelector" },
      ),
      O = d(
        [
          o("AdsUEditorSelectors").campaign.bulkByAccessor(
            r("AdsCampaignRecordAccessors").destination_type.get,
          ),
        ],
        function (t) {
          return o("AdsBulkValueUtils").getUniformValueOrDefault(t, null);
        },
        { name: i.id + ".uniformDestinationTypeSelector" },
      ),
      B = d(
        [
          o("AdsUEditorSelectors").campaign.bulkByAccessor(
            r("AdsCampaignRecordAccessors").promoted_object.object_store_url
              .get,
          ),
        ],
        function (t) {
          return o("AdsBulkValueUtils").getUniformValueOrDefault(t, null);
        },
        { name: i.id + ".uniformAppStoreURLSelector" },
      ),
      W = d(
        [w, $, L],
        function (t, n, r) {
          return o(
            "AdsUEditorAdgroupExistingPostCTACommonSelectorsUtils",
          ).adgroupIDsToExistingPostCTAObject(t, n, r);
        },
        { name: i.id + ".adgroupIDsToExistingPostCTAObjectSelector" },
      ),
      q = d(
        [E],
        function (t) {
          return t.map(function (e) {
            if (!e || e.mutatingCTA)
              return r("LoadObject").loading({ creatorModuleID: i.id });
            var t = e.fieldCTA || "NO_BUTTON",
              n = e.fieldLink || "";
            return r("LoadObject").withValue(
              { displayCTALink: n, displayCTAType: t },
              { creatorModuleID: i.id },
            );
          });
        },
        { name: i.id + ".callAdsExistingPostCTAObjectSelector" },
      ),
      U = r("adsCreateStoreSelector")(
        function (e) {
          return [].concat(k.getStores(e), A.getStores());
        },
        function (t) {
          var e = k(t),
            n = {
              postCTAType: r("AdsEmptyUniformMixedBulkValueTypes"),
              postCTAAppDestination: r("AdsEmptyUniformMixedBulkValueTypes"),
            },
            a = e.map(function (e) {
              if (!o("AdsPagePostUtils").isPostLoaded(e))
                return r("LoadObject").loading({ creatorModuleID: i.id });
              var t = A(e);
              return t.isLoading()
                ? r("LoadObject").loading(
                    r("LoadObject").forwardMetadata(t, i.id),
                  )
                : t.hasError()
                  ? t.getErrorEnforcing()
                  : t.getValueEnforcing();
            }),
            l = a.some(function (e) {
              r("LoadObject").loading({ creatorModuleID: i.id });
            });
          if (l) return r("LoadObject").loading({ creatorModuleID: i.id });
          var s = o("AdsBulkValueUtils").aggregateDeep(n, a),
            u = s.postCTAAppDestination,
            c = s.postCTAType;
          return r("LoadObject").withValue(
            { bulkPostCTAType: c, bulkPostCTAAppDestination: u },
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".existingPostCTABulkSelector" },
      ),
      V = d(
        [k, h],
        function (t, n) {
          return o(
            "AdsUEditorAdgroupExistingPostCTACommonSelectorsUtils",
          ).showPageWelcomeMessageBulkLogic(t, n);
        },
        { name: i.id + ".showPageWelcomeMesageBulkSelector" },
      ),
      H = d(
        [k, y],
        function (t, n) {
          var e = t.map(function (e) {
            var t = o(
              "AdsExistingPostCTAUtils",
            ).maybeGetPostIDFromObjectStoryID(e);
            if (r("isFalsey")(t)) return null;
            var a = n.get(t);
            if (a.hasValue()) return a.getValueEnforcing();
          });
          return e[0];
        },
        { name: i.id + ".pageWelcomeMesageSelector" },
      );
    function G(e, t, n, a, i, l, s) {
      var u = o("AdsBulkValueUtils").getValueOrMixed(t);
      return (n === r("AdsPromotedObjectTypes").MESSENGER ||
        n === r("AdsPromotedObjectTypes").WHATSAPP ||
        n === r("AdsPromotedObjectTypes").INSTAGRAM ||
        (a &&
          !o("WebToXFeatureGating").enableMultiPhotoWebCTAExpansion(
            a,
            l,
            e,
            s == null ? void 0 : s.account_id,
          ))) &&
        !o("AdsBulkValueUtils").isMixedValueMarker(u) &&
        u !== "NO_BUTTON"
        ? new (r("AdsUniformValue"))("NO_BUTTON")
        : o("AdsBulkValueUtils").isMixedValueMarker(u) || u === "NO_BUTTON"
          ? n === r("AdsPromotedObjectTypes").MESSENGER
            ? new (r("AdsUniformValue"))("MESSAGE_PAGE")
            : n === r("AdsPromotedObjectTypes").WHATSAPP
              ? new (r("AdsUniformValue"))("WHATSAPP_MESSAGE")
              : n === r("AdsPromotedObjectTypes").INSTAGRAM
                ? new (r("AdsUniformValue"))("INSTAGRAM_MESSAGE")
                : n === r("AdsPromotedObjectTypes").PHONE_CALL
                  ? new (r("AdsUniformValue"))("CALL_NOW")
                  : a || i
                    ? new (r("AdsUniformValue"))("MESSAGE_PAGE")
                    : new (r("AdsUniformValue"))(
                        r("gkx")("14839") ? "SEE_DETAILS" : "LEARN_MORE",
                      )
          : t;
    }
    function z(e, t, n, a, i) {
      var l = t;
      return (
        (e === r("AdsAPIObjectives").APP_INSTALLS ||
          r("AdsAppUtils").isAppEngagementObjective(e, n)) &&
          a != null &&
          !o("AdsBulkValueUtils").getValueOrMixed(l) &&
          (l = new (r("AdsUniformValue"))(a)),
        o("AdsAPICampaignRecordUtils").isWebAndAppPromotedObjectType(e, n) &&
          (l = new (r("AdsUniformValue"))(i)),
        l instanceof r("AdsEmptyValue")
          ? new (r("AdsUniformValue"))(void 0)
          : o("AdsBulkValueUtils").aggregate(
              l.getValues().filter(function (e) {
                return !!e;
              }),
            )
      );
    }
    function j(t, n, a, l, s, u, c, d, m, p, _, f) {
      var g,
        h,
        y = [],
        C = !1,
        b = !1;
      for (var v of t) {
        if (!o("AdsPagePostUtils").isPostLoaded(v))
          return r("LoadObject").loading({ creatorModuleID: i.id });
        var S = n(v);
        if (S.isLoading())
          return r("LoadObject").loading(
            r("LoadObject").forwardMetadata(S, i.id),
          );
        if (S.hasError())
          return r("LoadObject").withError(S.getErrorEnforcing(), {
            creatorModuleID: i.id,
          });
        if ((y.push(S.getValueEnforcing()), !b)) {
          var R = a(v);
          if (R.isLoading())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(R, i.id),
            );
          var L = R.getValueEnforcing();
          b = L.postAttachmentType === "album";
        }
        if (!C) {
          var E = a(v);
          if (E.isLoading())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(E, i.id),
            );
          var k = E.getValueEnforcing();
          C = k.postAttachmentType === "new_album";
        }
      }
      var I = (h = o("AdsBulkValueUtils")).aggregate(
          y.map(function (e) {
            return e.displayCTALink;
          }),
        ),
        T = h.aggregate(
          y.map(function (e) {
            return e.displayCTAType;
          }),
        ),
        D = h.aggregate(
          y.map(function (e) {
            return e.postCTADefaulting;
          }),
        ),
        x = h.aggregate(
          y.map(function (e) {
            return e.postCTALeadGenFormID;
          }),
        ),
        $ = h.aggregate(
          y.map(function (e) {
            return e.postCTALink;
          }),
        ),
        P = h.aggregate(
          y.map(function (e) {
            return e.postCTAType;
          }),
        ),
        N = h.getValueOrMixed(T),
        M = G(l, T, s, b, C, u, c),
        w = m == null || (g = m.web) == null ? void 0 : g.url,
        A = z(l, I, s, d, w),
        F = o("AdsBulkValueUtils").getUniformValueOrDefault(
          A,
          o("AdsBulkValueUtils").TYPED_MIXED_VALUE,
        ),
        O =
          N === "GET_DIRECTIONS" &&
          F != null &&
          !o("AdsBulkValueUtils").isMixedValueMarker(F) &&
          F.startsWith(r("adsCallToActionGetFBGEOUrlPrefix")()),
        B =
          N !== "GET_DIRECTIONS" &&
          F != null &&
          !o("AdsBulkValueUtils").isMixedValueMarker(F) &&
          r("ads-lib-urllib").isUrl(F) &&
          (e || (e = r("URI"))).isValidURI(r("ads-lib-urllib").normalize(F)),
        W = !o("AdsBulkValueUtils").isMixedValueMarker(F) && !(O || B),
        q =
          _.isInExistingPostRemoveSmctaFlow ||
          t.some(function (e) {
            return _.postIDsInRemoveSmctaFlow.has(e);
          }),
        U = t.some(function (e) {
          return p.has(e);
        }),
        V = U
          ? t.some(function (e) {
              return p.get(e);
            })
          : null,
        H =
          f != null
            ? t.reduce(function (e, t) {
                var n;
                return (n = f.get(t)) != null ? n : e;
              }, null)
            : null;
      return r("LoadObject").withValue(
        {
          bulkDisplayCTALink: A,
          bulkDisplayCTAType: M,
          bulkPostCTALeadGenFormID: x,
          bulkPostCTALink: $,
          bulkPostCTAType: P,
          bulkPostCTADefaulting: D,
          hasDisplayCTALinkError: W,
          isCTAPreSelected: V,
          isInExistingPostRemoveSmctaFlow: q,
          objective: l,
          pagePostIDs: t,
          preSelectedCTAType: H,
          showCTAMultiPhoto: b,
          showCTAAlbum: C,
        },
        { creatorModuleID: i.id },
      );
    }
    var K = d(
        [
          k,
          (s = r("adsCreateDynamicSelector"))(A),
          s(P),
          v,
          F,
          O,
          r("adsUEditorAccountSelector"),
          B,
          S,
          g,
          r("AdsExistingPostRemoveSmctaProvider").toFluxSelector(),
          r("AdsExistingPostPreSelectedCTATypeProvider").toFluxSelector(),
        ],
        function (t, n, r, o, a, i, l, s, u, c, d, m) {
          return j(t, n, r, o, a, i, l, s, u, c, d, m);
        },
        { name: i.id + ".existingPostCTABulkObjectSelector" },
      ),
      Q = d(
        [
          s(A),
          s(P),
          v,
          F,
          O,
          r("adsUEditorAccountSelector"),
          B,
          S,
          g,
          r("AdsExistingPostRemoveSmctaProvider").toFluxSelector(),
        ],
        function (t, n, r, o, a, i, l, s, u, c) {
          return function (e) {
            return j([e], t, n, r, o, a, i, l, s, u, c);
          };
        },
        { name: i.id + ".selectedPostCTABulkObjectSelector" },
      ),
      X = d(
        [K, o("adsAdgroupMessageTypeSelector").adsAdgroupMessageTypeSelector],
        function (t, n) {
          return Y(t, n);
        },
        { name: i.id + ".existingPostDisplayCTATypeSelector" },
      );
    function Y(e, t) {
      var n,
        a =
          e == null || (n = e.getValue()) == null ? void 0 : n.bulkPostCTAType,
        i = r("isTruthy")(a) ? o("AdsBulkValueUtils").getUniformValue(a) : null;
      if (r("isTruthy")(t)) {
        var l =
          t === "MESSAGE_PAGE" ||
          t === "WHATSAPP_MESSAGE" ||
          t === "INSTAGRAM_MESSAGE";
        return i != null &&
          l &&
          !o("AdsUEditorMessagingDestinationUtils").isCTXCTAType(i)
          ? i
          : t;
      }
      return i;
    }
    var J = d(
        [o("AdsUEditorAdgroupPageSelectors").adgroupIDsToPageLoadObjects],
        function (t) {
          return t.map(function (e) {
            return e.mapValue(function (e) {
              return e == null ? void 0 : e.can_viewer_advertise_with_posts;
            });
          });
        },
        { name: i.id + ".adgroupIDsToHasMutateCTAPermissionSelector" },
      ),
      Z = d(
        [s(A), s(I), J, h],
        function (t, n, a, l) {
          return function (e, s) {
            if (e == null || r("isFalsey")(e))
              return r("LoadObject").withError(
                r("err")("Error loading post/page"),
                { creatorModuleID: i.id },
              );
            var u = o("AdsPagePostUtils").getPostIdFromPagePostId_BROKEN(e);
            if (u == null || u === "" || !o("AdsPagePostUtils").isPostLoaded(e))
              return r("LoadObject").loading({ creatorModuleID: i.id });
            var c = t(e),
              d = N(n(e)),
              m = a.get(s);
            if (!c || !d || !m || c.hasError() || d.hasError() || m.hasError())
              return r("LoadObject").withError(
                r("err")("Error loading post/page"),
                { creatorModuleID: i.id },
              );
            if (o("AdsLoadObjectUtils").anyLoadingOrEmpty([c, d, m]))
              return r("LoadObject").loading({ creatorModuleID: i.id });
            var p = c.getValueEnforcing(),
              _ = p.postCTAType,
              f = d.getValueEnforcing(),
              g = m.getValueEnforcing(),
              h = l({ postID: u, currentAdgroupID: s });
            if (!h || h.hasError())
              return r("LoadObject").withError(
                r("err")("Error loading post/page"),
                { creatorModuleID: i.id },
              );
            if (h.isLoading() || !h.hasValue())
              return r("LoadObject").loading(
                r("LoadObject").forwardMetadata(h, i.id),
              );
            var y = h.getValueEnforcing();
            return r("LoadObject").withValue(
              babelHelpers.extends({ postCTAType: _ }, f, {
                isEligibleForExistingPostCTASelector: y,
                hasMutateCTAPermission: r("isTruthy")(g),
              }),
              { creatorModuleID: i.id },
            );
          };
        },
        { name: i.id + ".selectedPostVisibilityExtraDataSelector" },
      ),
      ee = d(
        [
          u.adgroups.mapTransformPlainObject(c.getPagePostID),
          Z,
          r("adsSimpleCreateSurfaceSelector"),
        ],
        function (t, n, r) {
          return t.map(function (e, t) {
            return n(e, t).mapValue(function (e) {
              return babelHelpers.extends({}, e, {
                isAdsSimpleCreateSurface: r,
              });
            });
          });
        },
        { name: i.id + ".adgroupIDsToVisibilityExtraDataSelector" },
      ),
      te = d(
        [k, r("adsUEditorAccountSelector")],
        function (t) {
          var e,
            n = o(
              "ClickToMessageAdoptionPerformanceLongTermHoldout",
            ).isAccountInEpdJurisdiction();
          if (n || t == null || t.length !== 1)
            return r("LoadObject").withValue(
              { showInThreadMultiphotoCarousel: !1 },
              { creatorModuleID: i.id },
            );
          var a = I(t[0]);
          if (a.isLoading())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(a, i.id),
            );
          var l = a.hasValueWithoutError() ? a.getValue() : null;
          if (l == null)
            return r("LoadObject").withValue(
              { showInThreadMultiphotoCarousel: !1 },
              { creatorModuleID: i.id },
            );
          var s = l.object_id,
            u = (e = l.attachments) == null ? void 0 : e.data;
          if (u == null)
            return r("LoadObject").withValue(
              { postID: s, showInThreadMultiphotoCarousel: !1 },
              { creatorModuleID: i.id },
            );
          var c = u.reduce(function (e, t) {
            var n;
            if (t.media_type !== "album") return e;
            var r = (n = t.subattachments) == null ? void 0 : n.data;
            return r
              ? e.concat(
                  r.reduce(function (e, t) {
                    var n,
                      r =
                        (n = t.media) == null || (n = n.image) == null
                          ? void 0
                          : n.src;
                    return (
                      t.type === "photo" && r != null && r !== "" && e.push(r),
                      e
                    );
                  }, []),
                )
              : e;
          }, []);
          return r("LoadObject").withValue(
            {
              imageSrcs: c,
              postID: s,
              showInThreadMultiphotoCarousel: c.length > 1,
            },
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".inThreadMultiphotoCarouselSourceSelector" },
      ),
      ne = d(
        [k, C],
        function (t, n) {
          var e = t.map(function (e) {
            var t = n.get(e);
            if (t.hasValue()) {
              var r;
              return (r = t.getValueEnforcing()) != null ? r : !1;
            }
            return !1;
          });
          return o("AdsBulkValueUtils").aggregate(e);
        },
        { name: i.id + ".postIsUpgradeCTASelector" },
      );
    ((l.pagePostIDSelector = k),
      (l.postCTAValuesSelector = T),
      (l.adgroupIDsToPostLoadObjectSelector = D),
      (l.adgroupIDsToPostWithCompleteIDSelector = x),
      (l.adgroupIDsToPostCTAValuesSelector = $),
      (l.adgroupIDsToDisplayCTAValuesSelector = w),
      (l.uniformCampaignPromotedObjectSelector = F),
      (l.adgroupIDsToExistingPostCTAObjectSelector = W),
      (l.callAdsExistingPostCTAObjectSelector = q),
      (l.existingPostCTABulkSelector = U),
      (l.showPageWelcomeMesageBulkSelector = V),
      (l.pageWelcomeMesageSelector = H),
      (l.existingPostCTABulkObjectSelector = K),
      (l.selectedPostCTABulkObjectSelector = Q),
      (l.existingPostDisplayCTATypeSelector = X),
      (l.existingPostDisplayCTAType = Y),
      (l.selectedPostVisibilityExtraDataSelector = Z),
      (l.adgroupIDsToVisibilityExtraDataSelector = ee),
      (l.inThreadMultiphotoCarouselSourceSelector = te),
      (l.postIsUpgradeCTASelector = ne));
  },
  98,
);
