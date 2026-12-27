__d(
  "SignalsConsolidatedDatasetDataManager",
  [
    "AdsEventsManagerDataManagerLogger",
    "AsyncRequest",
    "AsyncTypedRequest",
    "XAdsEventsManagerConsolidatedDatasetMetadataFetchControllerRouteBuilder",
    "XAdsEventsManagerConvertOfflineEventSetToDatasetControllerRouteBuilder",
    "XAdsEventsManagerCreateConsolidatedDataSetControllerRouteBuilder",
    "XAdsEventsManagerDataSourceGKCheckControllerRouteBuilder",
    "XAdsEventsManagerGetConsolidatedDatasetGivenAppIDControllerRouteBuilder",
    "XAdsEventsManagerHasReceivedAppCapiEventsControllerRouteBuilder",
    "XAdsEventsManagerRelinkConsolidatedAppControllerRouteBuilder",
    "XAdsEventsManagerUploadOfflineDataControllerRouteBuilder",
    "XAdsEventsManagerValidateLeadAdsUploadDataControllerRouteBuilder",
    "XAdsEventsManagerValidateManualUploadDataControllerRouteBuilder",
    "XOffsiteSignalContainerCheckConsolidationRolloutStatusControllerRouteBuilder",
    "XSignalsAssociationLoadEligibleAppControllerRouteBuilder",
    "XSignalsAssociationLoadEligibleDatasetControllerRouteBuilder",
    "XSignalsConsolidationAppDatasetAssociationControllerRouteBuilder",
    "promiseDone",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return new (r("AsyncRequest"))()
        .setURI(
          r(
            "XOffsiteSignalContainerCheckConsolidationRolloutStatusControllerRouteBuilder",
          ).buildUri({
            enforce_primary_signal_container_check: !1,
            signal_container_id: e,
          }),
        )
        .exec()
        .then(function (e) {
          var t = e.payload,
            n = t.consolidation_status,
            r = t.exception_message,
            o = t.is_consolidation_rollout,
            a = t.success;
          return {
            consolidationStatus: n,
            expectionMessage: r,
            isConsolidationRollout: o,
            success: a,
          };
        });
    }
    async function s(e) {
      var t = r(
        "XAdsEventsManagerGetConsolidatedDatasetGivenAppIDControllerRouteBuilder",
      ).buildUri({ app_id: e });
      try {
        var n = await new (r("AsyncTypedRequest"))().setURI(t).exec();
        return n.payload;
      } catch (e) {
        return null;
      }
    }
    function u(e) {
      return new Promise(function (t, n) {
        var o = r(
          "XOffsiteSignalContainerCheckConsolidationRolloutStatusControllerRouteBuilder",
        ).buildUri({
          enforce_primary_signal_container_check: !0,
          signal_container_id: e,
        });
        new (r("AsyncTypedRequest"))()
          .setURI(o)
          .setHandler(function (e) {
            var n = e.payload,
              r = n._exception_message,
              o = n.is_consolidation_rollout,
              a = n.success;
            t(o && a);
          })
          .setErrorHandler(function (e) {
            return n(e);
          })
          .send();
      });
    }
    function c(e) {
      return new Promise(function (t, n) {
        var o = r(
          "XOffsiteSignalContainerCheckConsolidationRolloutStatusControllerRouteBuilder",
        ).buildUri({
          enforce_primary_signal_container_check: !0,
          signal_container_id: e,
        });
        new (r("AsyncTypedRequest"))()
          .setURI(o)
          .setHandler(function (e) {
            var n = e.payload,
              r = n._exception_message,
              o = n.consolidation_status,
              a = n.is_consolidation_rollout,
              i = n.success;
            t(a && i && o === "WEB_APP_OFFLINE_CONTAINER");
          })
          .setErrorHandler(function (e) {
            return n(e);
          })
          .send();
      });
    }
    async function d(e) {
      var t = await new (r("AsyncTypedRequest"))(
        r(
          "XAdsEventsManagerConsolidatedDatasetMetadataFetchControllerRouteBuilder",
        ).buildUri({ data_source_id: e }),
      ).promisePayload();
      return Promise.resolve(t);
    }
    async function m(e) {
      var t = { dataset_id: e.datasetID };
      e.namespaceID != null && (t.namespace_id = e.namespaceID);
      var n = await new (r("AsyncTypedRequest"))(
        r(
          "XAdsEventsManagerValidateManualUploadDataControllerRouteBuilder",
        ).buildUri(t),
      )
        .setMethod("POST")
        .setData({ data: e.data })
        .promisePayload();
      return Promise.resolve(n);
    }
    function p(e) {
      var t = new Promise(function (t, n) {
        var o = r(
          "XAdsEventsManagerConsolidatedDatasetMetadataFetchControllerRouteBuilder",
        ).buildUri({ data_source_id: e });
        new (r("AsyncTypedRequest"))(o)
          .setPayloadHandler(function (e) {
            if (e.domainControlList) {
              var n = "";
              ((n = e.domainControlList.type),
                n === "WHITELIST".toLowerCase()
                  ? (e.domainControlList.type = "WHITELIST")
                  : n === "BLACKLIST".toLowerCase() &&
                    (e.domainControlList.type = "BLACKLIST"));
            }
            t({
              appAutomaticMatchingFields: e.appAutomaticMatchingFields,
              associatedAppDetails: e.associatedAppDetails,
              associatedIGAccountDetails: e.associatedIGAccountDetails,
              associatedPageDetails: e.associatedPageDetails,
              associatedWhatsAppBusinessAccountDetails:
                e.associatedWhatsAppBusinessAccountDetails,
              automaticMatchingFields: e.automaticMatchingFields,
              businessObjectID: e.businessObjectID,
              capability: e.capability,
              collectionRate: e.collectionRate,
              creationTime: e.creationTime,
              creator: e.creator,
              dataUseSetting: e.dataUseSetting,
              domainControlList: e.domainControlList,
              enableAutomaticMatching: e.enableAutomaticMatching,
              eventRules: e.eventRules,
              firstPartyCookieStatus: e.firstPartyCookieStatus,
              hasOFARedactedKeys: e.hasOFARedactedKeys,
              id: e.id,
              isAssociatedWithApp: e.isAssociatedWithApp,
              isCrm: e.isCrm,
              isIGUser: e.isIGUser,
              isInSensitiveVertical: e.isInSensitiveVertical,
              isOfflineActive: e.isOfflineActive,
              isUnavailable: e.isUnavailable,
              lastFiredTime: e.lastFiredTime,
              name: e.name,
              offlineDataSetColumnConfig: e.offlineDataSetColumnConfig,
              offlineDatasetID: e.offlineDatasetID,
              ownerAdAccount: e.ownerAdAccount,
              ownerBusiness: e.ownerBusiness,
              perDomainStat: e.perDomainStat,
              serverEventsBusinessIDs: e.serverEventsBusinessIDs,
              sharedAdAccounts: e.sharedAdAccounts,
              sharedAgencies: e.sharedAgencies,
              showAutomaticEvents: e.showAutomaticEvents,
              uploadRate: e.uploadRate,
              uploads: e.uploads,
            });
          })
          .setErrorHandler(function (e) {
            n(e);
          })
          .send();
      });
      return r("AdsEventsManagerDataManagerLogger").logPromise(
        t,
        "SignalsConsolidatedDatasetDataManager.loadConsolidatedDatasetMetadata",
      );
    }
    function _(e) {
      var t = e.checkAllClusterDataSourceIds,
        n = e.dataSourceID,
        o = e.gkNameList,
        a = e.logExposure;
      return o.length === 0
        ? Promise.resolve({})
        : new Promise(function (e, i) {
            var l = r(
              "XAdsEventsManagerDataSourceGKCheckControllerRouteBuilder",
            ).buildUri({
              check_all_cluster_data_source_ids: t,
              data_source_id: n,
              gk_name_list: o,
              log_exposure: a,
            });
            new (r("AsyncTypedRequest"))(l)
              .setPayloadHandler(function (t) {
                e(t);
              })
              .setErrorHandler(function (e) {
                i(e);
              })
              .send();
          });
    }
    function f(e) {
      var t = e.businessID,
        n = e.name,
        o = e.onSuccess,
        a = e.optionalAssociationAppID;
      r("promiseDone")(
        new Promise(function (e, o) {
          var i = r(
            "XAdsEventsManagerCreateConsolidatedDataSetControllerRouteBuilder",
          ).buildUri({
            business_id: t,
            name: n,
            optional_association_app_id: a,
          });
          new (r("AsyncRequest"))(i)
            .setPayloadHandler(function (t) {
              return e({
                businessObjectID: t.business_object_id,
                id: t.id,
                name: t.name,
              });
            })
            .setErrorHandler(function (e) {
              o(e.toError());
            })
            .send();
        }),
        function (e) {
          return o && o(e);
        },
        function (e) {},
      );
    }
    function g(e) {
      var t = e.businessID,
        n = e.isCRM,
        o = e.name,
        a = e.onFail,
        i = e.onSuccess,
        l = e.permittedAdAccountID;
      r("promiseDone")(
        new Promise(function (e, a) {
          var i;
          l == null
            ? (i = { business_id: t, is_crm: n, name: o })
            : (i = { ad_account_id: l, business_id: t, is_crm: n, name: o });
          var s = r(
            "XAdsEventsManagerCreateConsolidatedDataSetControllerRouteBuilder",
          ).buildUri(i);
          new (r("AsyncRequest"))(s)
            .setPayloadHandler(function (t) {
              return e({
                businessObjectID: t.business_object_id,
                id: t.id.toString(),
                name: t.name,
              });
            })
            .setErrorHandler(function (e) {
              a(e.toError());
            })
            .send();
        }),
        function (e) {
          return i && i(e);
        },
        function (e) {
          return (
            a && a(e == null ? void 0 : e.message, e == null ? void 0 : e.code)
          );
        },
      );
    }
    function h(e) {
      return new Promise(function (t, n) {
        var o = r(
          "XAdsEventsManagerHasReceivedAppCapiEventsControllerRouteBuilder",
        ).buildUri({ dataset_id: e });
        new (r("AsyncTypedRequest"))(o)
          .setPayloadHandler(function (e) {
            t(e);
          })
          .setErrorHandler(function (e) {
            n(e.toError());
          })
          .send();
      });
    }
    function y(e) {
      return new Promise(function (t, n) {
        var o = { app_id: e.appID };
        e.adAccountID != null && (o.ad_account_id = e.adAccountID);
        var a = r(
          "XSignalsAssociationLoadEligibleDatasetControllerRouteBuilder",
        ).buildUri(o);
        new (r("AsyncTypedRequest"))(a)
          .setPayloadHandler(function (e) {
            var n = e.map(function (e) {
              return e.auxiliaryData;
            });
            return t(n);
          })
          .setErrorHandler(function (e) {
            n(e.toError());
          })
          .send();
      });
    }
    function C(e) {
      return new Promise(function (t, n) {
        var o = r(
          "XSignalsAssociationLoadEligibleAppControllerRouteBuilder",
        ).buildUri({ dataset_id: e });
        new (r("AsyncTypedRequest"))(o)
          .setPayloadHandler(function (e) {
            t(
              e.map(function (e) {
                return e.toString();
              }),
            );
          })
          .setErrorHandler(function (e) {
            n(e.toError());
          })
          .send();
      });
    }
    async function b(e, t) {
      var n = await new (r("AsyncTypedRequest"))(
        r("XAdsEventsManagerUploadOfflineDataControllerRouteBuilder").buildUri({
          dataset_id: e,
          upload_tag: t,
        }),
      ).promisePayload();
      return Promise.resolve(n);
    }
    async function v(e) {
      var t = { dataset_id: e.datasetID };
      e.namespaceID != null && (t.namespace_id = e.namespaceID);
      var n = await new (r("AsyncTypedRequest"))(
        r(
          "XAdsEventsManagerValidateLeadAdsUploadDataControllerRouteBuilder",
        ).buildUri(t),
      )
        .setMethod("POST")
        .setData({ data: e.data })
        .promisePayload();
      return Promise.resolve(n);
    }
    function S(e, t, n, o) {
      r("promiseDone")(
        new Promise(function (o, a) {
          var i = r(
            "XAdsEventsManagerRelinkConsolidatedAppControllerRouteBuilder",
          ).buildUri({ business_id: n, new_dataset_id: t, old_dataset_id: e });
          new (r("AsyncTypedRequest"))(i)
            .setPayloadHandler(function () {
              o();
            })
            .setErrorHandler(function (e) {
              a(e.toError());
            })
            .send();
        }),
        function () {
          return o && o(e);
        },
        function (e) {},
      );
    }
    var R = 1e3,
      L = 10;
    async function E(t, n) {
      if ((n === void 0 && (n = L), !(n <= 0))) {
        try {
          var o = await e(t),
            a = o.consolidationStatus;
          if (a === "WEB_APP_OFFLINE_CONTAINER") return;
        } catch (e) {
          return;
        }
        return (
          await new Promise(function (e) {
            return r("setTimeout")(e, R);
          }),
          E(t, n - 1)
        );
      }
    }
    function k(e, t, n, o) {
      r("promiseDone")(
        new Promise(function (n, o) {
          var a = r(
            "XSignalsConsolidationAppDatasetAssociationControllerRouteBuilder",
          ).buildUri({ app_id: t, dataset_id: e });
          new (r("AsyncTypedRequest"))(a)
            .setPayloadHandler(function () {
              n();
            })
            .setErrorHandler(function (e) {
              o(e.toError());
            })
            .send();
        }).then(function () {
          return E(e);
        }),
        function () {
          return n && n();
        },
        function (e) {
          return o && o();
        },
      );
    }
    function I(e, t, n, o) {
      r("promiseDone")(
        new Promise(function (n, o) {
          var a = { business_id: t, offline_event_set_id: e },
            i = r(
              "XAdsEventsManagerConvertOfflineEventSetToDatasetControllerRouteBuilder",
            ).buildUri(a);
          new (r("AsyncRequest"))(i)
            .setPayloadHandler(function (e) {
              n(e);
            })
            .setErrorHandler(function (e) {
              o(e.toError());
            })
            .send();
        }),
        function (e) {
          return n && n(e);
        },
        function (e) {
          return o && o(e);
        },
      );
    }
    ((l.getConsolidationRolloutStatusWithoutPrimarySignalContainerCheck = e),
      (l.loadAssociatedDataset = s),
      (l.loadBackendGKcheckResult = u),
      (l.loadBackendGKWithAppCheckResult = c),
      (l.loadConsolidatedDatasetMetadataAsync = d),
      (l.validateManualUploadAsync = m),
      (l.loadConsolidatedDatasetMetadata = p),
      (l.checkDatasetGK = _),
      (l.createDatasetAndAssociateApp = f),
      (l.createDataset = g),
      (l.loadIfDatasetReceivesAppCapiEventsLast6Hours = h),
      (l.loadAppAssociationEligibleDatasets = y),
      (l.loadAppAssociationEligibleApps = C),
      (l.uploadDataAsync = b),
      (l.validateLeadAdsManualUploadAsync = v),
      (l.relinkApp = S),
      (l.associateAppWithDataset = k),
      (l.convertOfflineEventSetToDataset = I));
  },
  98,
);
