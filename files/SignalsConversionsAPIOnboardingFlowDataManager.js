__d(
  "SignalsConversionsAPIOnboardingFlowDataManager",
  [
    "AdsEventsManagerGatingUtils",
    "AsyncRequest",
    "AsyncTypedRequest",
    "ConversionsAPIMarketerOnboardingFlowAssets",
    "ConversionsAPIOnboardingEventConfigErrorAction",
    "ConversionsAPIOnboardingEventConfigSendRequestAction",
    "ConversionsAPIOnboardingEventConfigSuccessAction",
    "S2SErrorCodes",
    "SignalsEventsManagerLogger",
    "SignalsS2SSetupLogger",
    "ThisControllerNoLongerExists",
    "XConversionsAPIBrowserPixelSetupControllerRouteBuilder",
    "XS2SSignalsConnectionEventConfigControllerRouteBuilder",
    "XS2SUpdateSignalsConnectionEventConfigController",
    "XSignalsBusinessInviteUserByEmailCheckController",
    "getErrorSafe",
    "immutable",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("SignalsEventsManagerLogger").scope("CONVERIONS_API_ONBOARDING"),
      s = "SAVE_EVENTS_AND_PARAMETERS";
    async function u(t) {
      var n = r(
        "XConversionsAPIBrowserPixelSetupControllerRouteBuilder",
      ).buildUri({ pixel_id: t });
      try {
        var a = await new (r("AsyncRequest"))()
          .setAllowCrossOrigin(!0)
          .setURI(n)
          .setMethod("GET")
          .setReadOnly(!0)
          .exec();
        return a.payload;
      } catch (t) {
        var i = r("getErrorSafe")(t);
        return (
          e.logError(
            i,
            o("SignalsS2SSetupLogger").Actions.LOAD_BROWSER_PIXEL_SETUP_FAIL,
          ),
          { event_parameter_config: [] }
        );
      }
    }
    async function c(t) {
      var n = r(
        "XS2SSignalsConnectionEventConfigControllerRouteBuilder",
      ).buildUri({ pixel_id: t });
      try {
        var a = await new (r("AsyncRequest"))()
          .setAllowCrossOrigin(!0)
          .setURI(n)
          .setMethod("GET")
          .setReadOnly(!0)
          .exec();
        return a.payload;
      } catch (t) {
        var i = r("getErrorSafe")(t);
        return (
          e.logError(
            i,
            o("SignalsS2SSetupLogger").Actions.LOAD_EVENT_PARAMETER_CONFIG_FAIL,
          ),
          { event_parameter_config: [] }
        );
      }
    }
    function d(e) {
      (r("ConversionsAPIOnboardingEventConfigSuccessAction").dispatch(
        {
          result: o("ConversionsAPIMarketerOnboardingFlowAssets")
            .SAVE_SUCCESSFUL,
        },
        {
          line: "117",
          module: "SignalsConversionsAPIOnboardingFlowDataManager.js",
          moduleID: i.id,
        },
      ),
        e.scope(s).logDone());
    }
    var m = [
        o("S2SErrorCodes").errorCode
          .ADS_SERVER_SIDE_API__NEED_PIXEL_EDIT_PERMISSION,
      ],
      p = [
        o("S2SErrorCodes").errorCode
          .CONVERSIONS_API__VIOLATION_ENFORCEMENT_IN_TOKEN_GENERATION,
        o("S2SErrorCodes").errorCode.CONVERSIONS_API__USER_IS_BANHAMMERED,
      ];
    function _(e) {
      var t = e.error,
        n = e.logger;
      (r("ConversionsAPIOnboardingEventConfigErrorAction").dispatch(
        { error: t },
        {
          line: "142",
          module: "SignalsConversionsAPIOnboardingFlowDataManager.js",
          moduleID: i.id,
        },
      ),
        n.logError(t, "Failure to save Events and Parameters"));
      var o = t.code,
        a = o != null && m.includes(o),
        l = o != null && p.includes(o);
      a || l
        ? n.endUserFlowEventCancel(r("qpl")._(58208472, "3534"))
        : n.endUserFlowEventFailure(
            r("qpl")._(58208472, "3534"),
            "SAVE_EVENT_PARAMETER_CONFIG_FAIL",
          );
    }
    function f(e) {
      var t = e.businessID,
        n = e.currentStepName,
        a = e.eventParameterConfigMap,
        l = e.includeExtraField,
        u = l === void 0 ? !1 : l,
        c = e.logger,
        m = e.pixelID;
      (r("ConversionsAPIOnboardingEventConfigSendRequestAction").dispatch(
        {},
        {
          line: "176",
          module: "SignalsConversionsAPIOnboardingFlowDataManager.js",
          moduleID: i.id,
        },
      ),
        c.scope(s).logStart());
      var p = r("XS2SUpdateSignalsConnectionEventConfigController")
          .getURIBuilder()
          .getURI(),
        f = Object.values(a).map(function (e) {
          var t = r("immutable").Set();
          Object.keys(e.customDataParameters).forEach(function (n) {
            e.customDataParameters[n] && (t = t.add(n));
          });
          var n = {
            eventName: e.eventName,
            parameters: {
              customDataParameters: t,
              eventID: e.eventID,
              eventSourceURL: e.eventSourceURL,
              optOut: e.optOut,
              userDataParameters: o(
                "ConversionsAPIMarketerOnboardingFlowAssets",
              ).getUserDataParametersFromUserDataParameterSelectionMap(
                e.userDataParameters,
                u,
              ),
            },
          };
          return JSON.stringify(n);
        }),
        g = "NOT_STARTED";
      return (
        (o("AdsEventsManagerGatingUtils").isCurrentlyAdsEventsManager() ||
          n ===
            o("ConversionsAPIMarketerOnboardingFlowAssets")
              .ConversionsAPIMarketerOnboardingStepNameEnum
              .SEND_INSTRUCTIONS) &&
          (g = "IN_PROGRESS"),
        new Promise(function (e, n) {
          new (r("AsyncTypedRequest"))(p)
            .setAllowCrossOrigin(!0)
            .setMethod("POST")
            .setData({
              business_id: t,
              event_parameter_config: f,
              implementation_status: g,
              pixel_id: m,
            })
            .setPayloadHandler(function () {
              (d(c), e());
            })
            .setErrorHandler(function (e) {
              var t = e.toError();
              (_({ error: t, logger: c }), n(t));
            })
            .send();
        })
      );
    }
    function g(e, t, n) {
      var a = o("ThisControllerNoLongerExists").__DEADURI__("w2a74lqr4");
      return new Promise(function (o, i) {
        new (r("AsyncRequest"))(a)
          .setAllowCrossOrigin(!0)
          .setMethod("POST")
          .setData({ event_name: t, pii_key: n, pixel_id: e })
          .setPayloadHandler(function () {
            o();
          })
          .setErrorHandler(function (e) {
            var t = e.toError();
            i(t);
          })
          .send();
      });
    }
    function h(e) {
      var t = e.businessID,
        n = e.email,
        a = e.pixelID,
        i = e.setEmailUserStatus,
        l = e.setIsSendButtonLoading,
        s = e.setIsSendEmailButtonDisabled,
        u = e.setPixelTasks,
        c = e.setSelectedUserID,
        d = r("XSignalsBusinessInviteUserByEmailCheckController")
          .getURIBuilder()
          .getURI();
      new (r("AsyncRequest"))()
        .setURI(d)
        .setMethod("POST")
        .setData({ business_id: t, user_emails: [n] })
        .setHandler(function (e) {
          var r = e.getPayload(),
            d = r.user_roles_by_email,
            m = d.find(function (e) {
              return e.email === n;
            }),
            p = m == null ? void 0 : m.status;
          (o(
            "ConversionsAPIMarketerOnboardingFlowAssets",
          ).setEmailUserStatusBasedOnBusinessRole(p, i),
            p === "employee" &&
              t != null &&
              m != null &&
              (c(m.id),
              o(
                "ConversionsAPIMarketerOnboardingFlowAssets",
              ).loadPixelTasksForUserID(m.id, a, u)),
            l(!1),
            s(p === "pending"));
        })
        .send();
    }
    ((l.getBrowserPixelSetup = u),
      (l.getEventParameterConfigForPixel = c),
      (l.createConversionsAPIEventParameterConfigForPixel = f),
      (l.updateConversionsAPIEventParameterForPixel = g),
      (l.checkUserRoleOnBusinessViaEmail = h));
  },
  98,
);
