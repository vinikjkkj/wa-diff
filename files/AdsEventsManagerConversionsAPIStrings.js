__d(
  "AdsEventsManagerConversionsAPIStrings",
  ["fbt", "ix", "GeoLink.react", "immutable", "react"],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = s._(/*BTDS*/ ""),
      m = Object.freeze({
        APP: s._(/*BTDS*/ ""),
        MESSAGING: s._(/*BTDS*/ ""),
        OFFLINE: s._(/*BTDS*/ ""),
        SOURCE: s._(/*BTDS*/ ""),
        WEB: s._(/*BTDS*/ ""),
      }),
      p = Object.freeze({ DESC: s._(/*BTDS*/ ""), TITLE: s._(/*BTDS*/ "") }),
      _ = Object.freeze({
        getOverviewStepContent: function () {
          return r("immutable").List([
            {
              description: s._(/*BTDS*/ ""),
              icon: u("1352156"),
              title: s._(/*BTDS*/ ""),
            },
            {
              description: s._(/*BTDS*/ ""),
              icon: u("1614591"),
              title: s._(/*BTDS*/ ""),
            },
          ]);
        },
      }),
      f = Object.freeze({
        ADDITIONAL_EVENT_CARD_DESC: s._(/*BTDS*/ ""),
        ADDITIONAL_EVENT_CARD_TITLE: s._(/*BTDS*/ ""),
        APP_EVENT_DESC: s._(/*BTDS*/ ""),
        APP_EVENT_TITLE: s._(/*BTDS*/ ""),
        DESC: s._(/*BTDS*/ ""),
        PIXEL_EVENT_TITLE: s._(/*BTDS*/ ""),
        SERVER_EVENT_DESC: s._(/*BTDS*/ ""),
        SERVER_EVENT_TITLE: s._(/*BTDS*/ ""),
        TITLE: s._(/*BTDS*/ ""),
      });
    function g(e) {
      return s._(/*BTDS*/ "", [s._param("events count", e)]);
    }
    function h(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function y(e) {
      if (e == null || e === "") return s._(/*BTDS*/ "");
      var t = "https://business.facebook.com/settings/info?business_id=" + e;
      return s._(/*BTDS*/ "", [
        s._param(
          "learnMoreLink",
          c.jsx(r("GeoLink.react"), {
            href: t,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    y.displayName = y.name + " [from " + i.id + "]";
    var C = Object.freeze({
        ADDITIONAL_PARAMETERS: s._(/*BTDS*/ ""),
        APP_ONLY_PARAMETER: s._(/*BTDS*/ ""),
        CUSTOMER_INFORMATION_DESCRIPTION: function (t) {
          return s._(/*BTDS*/ "", [s._param("event name", t)]);
        },
        CUSTOMER_INFORMATION_PARAMETERS_TITLE: s._(/*BTDS*/ ""),
        EVENT_DETAIL_PARAMETERS_DESCRIPTION: function (t) {
          return s._(/*BTDS*/ "", [s._param("event name", t)]);
        },
        EVENT_DETAIL_PARAMETERS_TITLE: s._(/*BTDS*/ ""),
        LEARN_MORE: s._(/*BTDS*/ ""),
        RECOMMENDED: s._(/*BTDS*/ ""),
        RECOMMENDED_PARAMENTER_FOR_ADVANCED_MATCHING_DESCRIPTION: s._(
          /*BTDS*/ "",
        ),
        REQUIRED_PARAMETER_CONVERSIONS_API: s._(/*BTDS*/ ""),
        REQUIRED_PARAMETER_PURCHASE_EVENT: s._(/*BTDS*/ ""),
        SELECT_PARAMETERS_DESCRIPTION: s._(/*BTDS*/ ""),
        SELECT_PARAMETERS_TITLE: s._(/*BTDS*/ ""),
      }),
      b = Object.freeze({ DESC: s._(/*BTDS*/ ""), TITLE: s._(/*BTDS*/ "") }),
      v = Object.freeze({
        CHECKBOX_LABEL: s._(/*BTDS*/ ""),
        DESC: s._(/*BTDS*/ ""),
        MANUALLY_IMPLEMENT_CARD_DESCRIPTION: s._(/*BTDS*/ ""),
        MANUALLY_IMPLEMENT_CARD_TITLE: s._(/*BTDS*/ ""),
        OPEN_GUIDE_LINK_TEXT: s._(/*BTDS*/ ""),
        SEND_INSTRUCTIONS_CARD_DESCRIPTION: s._(/*BTDS*/ ""),
        SEND_INSTRUCTIONS_CARD_TITLE: s._(/*BTDS*/ ""),
        TITLE: s._(/*BTDS*/ ""),
      }),
      S = Object.freeze({
        BACK_STEP_BUTTON_LABEL: s._(/*BTDS*/ ""),
        CANCEL_STEP_BUTTON_LABEL: s._(/*BTDS*/ ""),
        CONFIRM_SETUP_BUTTON_LABEL: s._(/*BTDS*/ ""),
        CONTINUE_STEP_BUTTON_LABEL: s._(/*BTDS*/ ""),
        FINISH_STEP_BUTTON_LABEL: s._(/*BTDS*/ ""),
        SELECT_CUSTOMER_INFO_PARAMETER: s._(/*BTDS*/ ""),
        SELECT_EVENT: s._(/*BTDS*/ ""),
      }),
      R = Object.freeze({ CONTENT: s._(/*BTDS*/ ""), TITLE: s._(/*BTDS*/ "") }),
      L = Object.freeze({ CONTENT: s._(/*BTDS*/ ""), TITLE: s._(/*BTDS*/ "") }),
      E = Object.freeze({ CONTENT: s._(/*BTDS*/ ""), TITLE: s._(/*BTDS*/ "") });
    ((l.MARKETER_ASSESSMENT_TITLE = d),
      (l.ActionSourceStrings = m),
      (l.MarketerAssessmentOverview = p),
      (l.MarketerAssessmentFlowStrings = _),
      (l.MarketerAssessmentSelectEvents = f),
      (l.getSelectedEventsCount = g),
      (l.getSelectFewerEventsMessage = h),
      (l.getEmailToSelfTooltip = y),
      (l.MarketerAssessmentSelectParameters = C),
      (l.MarketerAssessmentReviewSetup = b),
      (l.MarketerAssessmentSeeInstructions = v),
      (l.MarketerAssessmentFlowLabels = S),
      (l.WarningModalContent = R),
      (l.OverwriteModalContent = L),
      (l.ActionSourceToggleWarningModalContent = E));
  },
  226,
);
