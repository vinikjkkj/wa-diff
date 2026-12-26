__d(
  "AdsDraftDataManager",
  [
    "errorCode",
    "invariant",
    "AdDraftOwnership",
    "AdDraftPublishStatuses",
    "AdDraftStates",
    "AdsAMUIQualityFixesExperiment",
    "AdsAPIDraftPaths",
    "AdsApplicationIDs",
    "AdsApplicationUtils",
    "AdsBaseDataManager",
    "AdsCurrentUser",
    "AdsDefaultDraftNameConfig",
    "AdsDraftDataManagerFields",
    "AdsDraftDataManagerPreloader",
    "AdsDraftDraftBatchLoadErrorDataAction",
    "AdsDraftDraftBatchLoadedDataAction",
    "AdsDraftDraftCurrentDraftLoadErrorDataAction",
    "AdsDraftDraftCurrentDraftLoadedDataAction",
    "AdsDraftDraftDiscardErrorDataAction",
    "AdsDraftDraftDiscardedDataAction",
    "AdsDraftLoginAsDraftsLoadedDataAction",
    "AdsDraftPublishDataManager",
    "AdsDraftPublishQPLUserFlowLogging",
    "AdsDraftPublishQPLUserFlowLoggingConsts",
    "AdsDraftPublishRealtimeClient",
    "AdsDraftTypes",
    "AdsGraphAPI",
    "AdsLoginAs",
    "AdsManagerQPLUserFlowLogger",
    "AdsMgmtPreloadingUtils",
    "AdsPEEmployeeSelectDraftUtils",
    "AdsPerfInteractionsController",
    "FBLogger",
    "GraphAPIRetry",
    "QPLEvent",
    "adsDraftCreateToastCardForPublishComplete",
    "adsDraftGetFragmentStatusesFromPublishResponse",
    "err",
    "formatDate",
    "getByPath",
    "immutable",
    "justknobx",
    "promiseDone",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = function (t, n) {
        return !0;
      },
      d = 3;
    function m(e) {
      return (
        e.is_transient === !0 ||
        e.code === 2 ||
        e.error_subcode === 1357045 ||
        e.error_subcode === 1357051
      );
    }
    var p = [1e3, 2e3, 4e3];
    function _(e) {
      return e.code === 100 && e.error_subcode === 33;
    }
    var f =
        "loginas draft for " +
        String(r("AdsCurrentUser").employeeName) +
        " " +
        r("formatDate")(new Date(), "Y-m-d", { skipPatternLocalization: !0 }),
      g = "Shared ad account draft";
    function h(e) {
      return (
        e === r("AdsDraftTypes").LOGIN_AS_ACTIVE ||
        e === r("AdsDraftTypes").LOGIN_AS_CREATE_NEW
      );
    }
    var y = (function (t) {
        function n() {
          for (var e, n = arguments.length, a = new Array(n), l = 0; l < n; l++)
            a[l] = arguments[l];
          return (
            (e = t.call.apply(t, [this].concat(a)) || this),
            (e.load = function (t) {
              r("promiseDone")(e.$AdsDraftDataManager$p_1(t));
            }),
            (e.getOrCreateCurrentDraft = function (t) {
              var n,
                a = t.accountID,
                l = t.adsApplicationID,
                s = t.ownershipType,
                u = t.type,
                _ = u === void 0 ? r("AdsDraftTypes").ACTIVE : u,
                y = { name: c },
                C = i.id + ".getOrCreateCurrentDraft",
                b = o("AdsGraphAPI").get(C).adaccount(a).edge("addrafts");
              (s !== r("AdDraftOwnership").AD_ACCOUNT &&
                (b = b.preloadedBy(
                  r("AdsDraftDataManagerPreloader").preloader,
                  o("AdsMgmtPreloadingUtils").defaultConfig,
                  { fieldComparators: y, ignoreMismatches: !0 },
                )),
                r("promiseDone")(
                  o("GraphAPIRetry")
                    .postWithRetries_UNSAFE_IDEMPOTENT_ONLY(
                      b.setPriority("HIGH"),
                      ((n = {}),
                      (n.name = h(_)
                        ? f
                        : _ === r("AdsDraftTypes").AD_ACCOUNT_ACTIVE
                          ? g
                          : r("AdsDefaultDraftNameConfig").draft_name),
                      (n.use_active_draft_if_exists = !0),
                      (n.use_employee_draft = h(_)),
                      (n.application_id = l),
                      (n.ownership_type = s),
                      n),
                      d,
                      function (e) {
                        return (
                          m(e) &&
                          o(
                            "AdsAMUIQualityFixesExperiment",
                          ).isAMUIQualityFixesTestArm("t295799688") &&
                          r("justknobx")._("7635")
                        );
                      },
                    )
                    .then(function (t) {
                      return e.$AdsDraftDataManager$p_1(t.id, p);
                    }),
                  function (t) {
                    t && t.id
                      ? e.$AdsDraftDataManager$p_2(a, t, _, l, t.ownership_type)
                      : r(
                          "AdsDraftDraftCurrentDraftLoadErrorDataAction",
                        ).dispatch(
                          {
                            accountID: a,
                            adsApplicationID: l,
                            currentDraftID: void 0,
                            error: r("err")(
                              "Draft creation failed, API response is undefined",
                            ),
                          },
                          {
                            line: "448",
                            module: "AdsDraftDataManager.js",
                            moduleID: i.id,
                          },
                        );
                  },
                  function (e) {
                    return r(
                      "AdsDraftDraftCurrentDraftLoadErrorDataAction",
                    ).dispatch(
                      {
                        accountID: a,
                        adsApplicationID: l,
                        currentDraftID: void 0,
                        error: e,
                      },
                      {
                        line: "458",
                        module: "AdsDraftDataManager.js",
                        moduleID: i.id,
                      },
                    );
                  },
                ));
            }),
            (e.getCurrentDraftIncludingLoginAs = async function (t) {
              var n = await Promise.all([
                  e.$AdsDraftDataManager$p_4(
                    t,
                    null,
                    r("AdsDraftTypes").ACTIVE,
                    r("AdsApplicationIDs").ADS_POWER_EDITOR,
                    r("AdDraftOwnership").USER,
                  ),
                  e.$AdsDraftDataManager$p_4(
                    t,
                    null,
                    r("AdsDraftTypes").LOGIN_AS_ACTIVE,
                    r("AdsApplicationIDs").ADS_POWER_EDITOR,
                    r("AdDraftOwnership").USER,
                  ),
                ]),
                a = n[0],
                l = n[1],
                s = r("immutable")
                  .Map()
                  .withMutations(function (e) {
                    (a && e.set(r("AdsDraftTypes").ACTIVE, a),
                      l && e.set(r("AdsDraftTypes").LOGIN_AS_ACTIVE, l));
                  }),
                u = o(
                  "AdsPEEmployeeSelectDraftUtils",
                ).isUseLoginAsActiveUrlParamPresent();
              (r("AdsDraftLoginAsDraftsLoadedDataAction").dispatch(
                { accountID: t, drafts: s, hideSelectDraftModal: u },
                {
                  line: "502",
                  module: "AdsDraftDataManager.js",
                  moduleID: i.id,
                },
              ),
                u &&
                  e.onCurrentDraftSelectedThroughLoginas(
                    t,
                    s.get(r("AdsDraftTypes").LOGIN_AS_ACTIVE),
                    r("AdsDraftTypes").LOGIN_AS_ACTIVE,
                    r("AdsApplicationIDs").ADS_POWER_EDITOR,
                    r("AdDraftOwnership").USER,
                  ));
            }),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.$AdsDraftDataManager$p_1 = function (t, n) {
            var e,
              a = this;
            n === void 0 && (n = []);
            var l = i.id + "._load";
            return o("AdsGraphAPI")
              .get(l)
              .root("addraft_" + t)
              .batched()
              .preloadedBy(
                r("AdsDraftDataManagerPreloader").preloader,
                o("AdsMgmtPreloadingUtils").defaultConfig,
              )
              .get(
                ((e = {}),
                (e.fields = r("AdsDraftDataManagerFields").fields),
                e),
              )
              .then(
                function (e) {
                  return (a.__handleSuccess(["load"], t, null, e), e);
                },
                function (e) {
                  var o = n,
                    i = o[0],
                    l = babelHelpers.arrayLikeToArray(o).slice(1);
                  return i != null && _(e)
                    ? new Promise(function (e) {
                        r("setTimeout")(e, i);
                      }).then(function () {
                        return a.$AdsDraftDataManager$p_1(t, l);
                      })
                    : a.__handleError(["load"], t, null, e);
                },
              );
          }),
          (a.loadAll = function (t) {
            t.forEach(this.load, this);
          }),
          (a.discardFragments = function (t) {
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .object("draft_id", t)
                .edge("discard_fragments")
                .post(),
              function (e) {
                return r("AdsDraftDraftDiscardedDataAction").dispatch(
                  { draftID: t },
                  {
                    line: "181",
                    module: "AdsDraftDataManager.js",
                    moduleID: i.id,
                  },
                );
              },
              function (e) {
                return r("AdsDraftDraftDiscardErrorDataAction").dispatch(
                  { error: e },
                  {
                    line: "182",
                    module: "AdsDraftDataManager.js",
                    moduleID: i.id,
                  },
                );
              },
            );
          }),
          (a.onCurrentDraftSelectedThroughLoginas = function (
            t,
            n,
            r,
            o,
            a,
            i,
          ) {
            (i === void 0 && (i = !1),
              this.$AdsDraftDataManager$p_2(t, n, r, o, a, i));
          }),
          (a.$AdsDraftDataManager$p_2 = function (n, a, l, s, c, d) {
            d === void 0 && (d = !1);
            var t = this.$AdsDraftDataManager$p_3(a);
            if (t === "NO_DRAFT") {
              this.getOrCreateCurrentDraft({
                accountID: n,
                adsApplicationID: s,
                ownershipType: c,
                type: c === r("AdDraftOwnership").AD_ACCOUNT ? l : void 0,
              });
              return;
            }
            if (
              (a || u(0, 2836),
              t === "CLOSE_AND_USE" &&
                r("AdsDraftPublishDataManager").close(
                  a.id,
                  void 0,
                  void 0,
                  "CLOSE_AND_USE",
                ),
              r("AdsDraftDraftCurrentDraftLoadedDataAction").dispatch(
                {
                  accountID: n,
                  draft: a,
                  draftID: a.id,
                  draftType: l,
                  adsApplicationID: s,
                  wasRefreshed: d,
                },
                {
                  line: "236",
                  module: "AdsDraftDataManager.js",
                  moduleID: i.id,
                },
              ),
              !!o("AdsApplicationUtils").isPowerEditor())
            ) {
              var m = a.publish_status,
                p = m == null ? void 0 : m.async_request_set_id;
              if (p != null) {
                var _ = o(
                  "AdsDraftPublishQPLUserFlowLoggingConsts",
                ).PUBLISH_USER_FLOWS.filter(function (e) {
                  return o("AdsManagerQPLUserFlowLogger").isActiveFlow(e);
                });
                if (_.length > 0)
                  r("FBLogger")("ads_draft_publish").warn(
                    "Existing publish flow %s is active in publish from reload path: draft ID %s, async_request_set_id %s",
                    _.map(function (t) {
                      return (e || (e = o("QPLEvent"))).getMarkerId(t);
                    }).join(", "),
                    a.id,
                    p,
                  );
                else {
                  (o(
                    "AdsDraftPublishQPLUserFlowLogging",
                  ).registerSharedPointCallbacks(),
                    r("AdsPerfInteractionsController").startInteraction(
                      "am.publish_ads.in_reload",
                      i.id,
                    ));
                  var f = r("adsDraftGetFragmentStatusesFromPublishResponse")(
                    m,
                  );
                  r(
                    "AdsPerfInteractionsController",
                  ).addCustomInteractionAnnotation("am.toast_card.publish", {
                    async_request_set_id: p,
                    draft_id: a.id,
                    fragment_count: f.length,
                  });
                }
                o("AdsDraftPublishRealtimeClient").updatePublishStatus(
                  p,
                  m.status,
                );
              }
              t === "CLOSE_AND_USE" &&
                r("adsDraftCreateToastCardForPublishComplete")(
                  "pe-initial-publish",
                  r("adsDraftGetFragmentStatusesFromPublishResponse")(m),
                  m.async_request_set_id,
                  null,
                  !1,
                  n,
                );
            }
          }),
          (a.$AdsDraftDataManager$p_4 = function (t, n, a, l, s) {
            var e;
            if (
              a === r("AdsDraftTypes").LOGIN_AS_ACTIVE &&
              !o("AdsLoginAs").isUsingLoginAsDrafts()
            )
              return Promise.resolve(null);
            var u = i.id + "._loadCurrentDraft",
              c = o("AdsGraphAPI")
                .get(u)
                .adaccount(t)
                .edge("current_addrafts")
                .setPriority("HIGH")
                .batched(),
              d =
                ((e = {}),
                (e.cross_application_id = l),
                (e.fields = r("AdsDraftDataManagerFields").fields),
                (e.use_employee_draft = h(a)),
                (e.ownership_type = s),
                e);
            return c.get(d).then(
              function (e) {
                return r("getByPath")(e, ["data", "0"]);
              },
              function (e) {
                return r(
                  "AdsDraftDraftCurrentDraftLoadErrorDataAction",
                ).dispatch(
                  {
                    accountID: t,
                    adsApplicationID: l,
                    currentDraftID: n,
                    error: e,
                  },
                  {
                    line: "329",
                    module: "AdsDraftDataManager.js",
                    moduleID: i.id,
                  },
                );
              },
            );
          }),
          (a.$AdsDraftDataManager$p_3 = function (t) {
            var e = r("getByPath")(
              t,
              r("AdsAPIDraftPaths").ADDRAFT_FRAGMENTS.SUMMARY.TOTAL_COUNT,
            );
            if (!t || e == null) return "NO_DRAFT";
            var n = t.publish_status,
              o = n == null ? void 0 : n.status;
            return t.state !== r("AdDraftStates").EDITING &&
              o &&
              (o === r("AdDraftPublishStatuses").SUCCEEDED ||
                o === r("AdDraftPublishStatuses").FAILED)
              ? "CLOSE_AND_USE"
              : "USE";
          }),
          (a.__onBatchLoaded = function (t) {
            r("AdsDraftDraftBatchLoadedDataAction").dispatch(
              { drafts: t },
              { line: "520", module: "AdsDraftDataManager.js", moduleID: i.id },
            );
          }),
          (a.__onBatchLoadError = function (t) {
            r("AdsDraftDraftBatchLoadErrorDataAction").dispatch(
              { errors: t },
              { line: "526", module: "AdsDraftDataManager.js", moduleID: i.id },
            );
          }),
          (a.delete = function (t) {
            u(0, 1537, this.constructor.name, "delete");
          }),
          n
        );
      })(r("AdsBaseDataManager")),
      C = new y();
    l.default = C;
  },
  98,
);
