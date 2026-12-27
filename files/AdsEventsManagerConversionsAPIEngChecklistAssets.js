__d(
  "AdsEventsManagerConversionsAPIEngChecklistAssets",
  [
    "fbt",
    "ix",
    "AdsEventsManagerConversionsAPIEngChecklistStepEnum",
    "UnifiedStandardEventDetails",
    "immutable",
    "meta-brand-caret-right-outline-24",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = [
        (e = r("AdsEventsManagerConversionsAPIEngChecklistStepEnum"))
          .GET_STARTED,
        e.EXPLORE_INTEGRATION,
        e.GENERATE_ACCESS_TOKEN,
        e.SET_UP_EVENTS,
        e.FINISH_SETUP,
      ],
      d = 3,
      m = 4,
      p = s._(/*BTDS*/ ""),
      _ = Object.freeze({
        EXPLORE_INTEGRATION_STEPPER_LABEL: s._(/*BTDS*/ ""),
        FINISH_IMPLEMENTATION_STEPPER_LABEL: s._(/*BTDS*/ ""),
        GENERATE_ACCESS_TOKEN_STEPPER_LABEL: s._(/*BTDS*/ ""),
        GETTING_STARTED_STEPPER_LABEL: s._(/*BTDS*/ ""),
        MANAGE_IMPLEMENTATION_STEPPER_LABEL: s._(/*BTDS*/ ""),
        SET_UP_EVENTS_STEPPER_LABEL: s._(/*BTDS*/ ""),
      }),
      f = s._(/*BTDS*/ ""),
      g = Object.freeze({
        BUTTON_LABEL: s._(/*BTDS*/ ""),
        DESCRIPTION: s._(/*BTDS*/ ""),
        HEADING: s._(/*BTDS*/ ""),
        INSTRUCTION: s._(/*BTDS*/ ""),
      }),
      h = "https://developers.facebook.com/docs/marketing-api/conversions-api",
      y = Object.freeze({
        HEADING: s._(/*BTDS*/ ""),
        SETTING_UP_PARAMETERS_DESCRIPTION: s._(/*BTDS*/ ""),
        SETTING_UP_PARAMETERS_HEADING: s._(/*BTDS*/ ""),
        USING_API_DESCRIPTION: s._(/*BTDS*/ ""),
        USING_API_HEADING: s._(/*BTDS*/ ""),
      }),
      C = "https://developers.facebook.com/docs/marketing-api/conversions-api",
      b =
        "https://developers.facebook.com/docs/marketing-api/conversions-api/parameters",
      v = Object.freeze({
        COPY_ACCESS_TOKEN_INSTRUCTION: s._(/*BTDS*/ ""),
        GENERATE_ACCESS_TOKEN_BUTTON_LABEL: s._(/*BTDS*/ ""),
        GENERATE_ACCESS_TOKEN_FAIL_BODY: s._(/*BTDS*/ ""),
        GENERATE_ACCESS_TOKEN_FAIL_TITLE: s._(/*BTDS*/ ""),
        SETTINGS_CREATE_ACCESS_TOKEN_BUTTON_TOOLTIP: s._(/*BTDS*/ ""),
        UNAVAILABLE_TO_GENERATE_TOKEN_TOOLTIP: s._(/*BTDS*/ ""),
      }),
      S = Object.freeze({
        DESCRIPTION: s._(/*BTDS*/ ""),
        HEADING: s._(/*BTDS*/ ""),
        INSTRUCTION: s._(/*BTDS*/ ""),
        LINK_TEXT: s._(/*BTDS*/ ""),
      }),
      R =
        "https://developers.facebook.com/docs/marketing-api/conversions-api#access-token",
      L = s._(/*BTDS*/ ""),
      E = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("timestamp", t),
          s._param("creator", n),
        ]);
      },
      k =
        "https://graph.facebook.com/{API_VERSION}/{DATASET_ID}/events?access_token={TOKEN}",
      I = Object.freeze({
        CUSTOM_DATA_PARAMETERS_LINK_TEXT: s._(/*BTDS*/ ""),
        DEBUG_LINK_TEXT: s._(/*BTDS*/ ""),
        DESCRIPTION: s._(/*BTDS*/ ""),
        EVENT_PARAMETERS_LINK_TEXT: s._(/*BTDS*/ ""),
        HEADING: s._(/*BTDS*/ ""),
        POST_REQUEST_DESCRIPTION: s._(/*BTDS*/ "", [
          s._param("Link for API endpoint", k),
        ]),
        POST_REQUEST_EXTRA_DESCRIPTION: s._(/*BTDS*/ ""),
        POST_REQUEST_HEADING: s._(/*BTDS*/ ""),
        SEND_APP_REQUEST_SUCCESS_DESCRIPTION: s._(/*BTDS*/ ""),
        STANDARD_EVENTS_LINK_TEXT: s._(/*BTDS*/ ""),
        TEST_EVENTS_BUTTON_LABEL: s._(/*BTDS*/ ""),
        TEST_EVENTS_DESCRIPTION: s._(/*BTDS*/ ""),
        TEST_EVENTS_HEADER: s._(/*BTDS*/ ""),
        USER_DATA_PARAMETERS_LINK_TEXT: s._(/*BTDS*/ ""),
      }),
      T = Object.freeze({
        BUTTON_LABEL: s._(/*BTDS*/ ""),
        DESCRIPTION: s._(/*BTDS*/ ""),
        HEADING: s._(/*BTDS*/ ""),
      }),
      D = s._(/*BTDS*/ ""),
      x = Object.freeze({
        ADDED: s._(/*BTDS*/ ""),
        CUSTOMER_INFORMATION_PARAMETERS_HEADING: s._(/*BTDS*/ ""),
        DESCRIPTION: s._(/*BTDS*/ ""),
        EVENT_PARAMETERS_HEADING: s._(/*BTDS*/ ""),
        HEADING: s._(/*BTDS*/ ""),
      }),
      $ = r("immutable").Map(r("UnifiedStandardEventDetails")),
      P = function (t) {
        var e = $.get(t);
        return s._(/*BTDS*/ "", [
          s._param(
            "Event name",
            e != null
              ? e.name
              : t === M
                ? s._(/*BTDS*/ "")
                : s._(/*BTDS*/ "", [s._param("event name", t)]),
          ),
        ]);
      },
      N = function (t) {
        var e = $.get(t);
        return e != null
          ? e.description
          : t === M
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
      },
      M = "MobileAppInstall",
      w = function (t) {
        return s._(/*BTDS*/ "", [s._param("data set ID", t)]);
      },
      A = function (t) {
        return (
          'curl -X POST \\\n     --form-string \'data=[{"action_source":"app","event_name":"MobileAppInstall","event_time":<EVENT_TIME>,"opt_out":false,"user_data":{<USER_DATA>}}]\' \\\n     -F \'access_token=<ACCESS_TOKEN>\' \\\n  https://graph.facebook.com/<API_VERSION>/' +
          t +
          "/events \n"
        );
      },
      F = '{"event_received": 1}',
      O = Object.freeze([
        {
          description: s._(/*BTDS*/ ""),
          heading: s._(/*BTDS*/ ""),
          link: "https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api#event-transaction-time",
        },
        {
          description: s._(/*BTDS*/ ""),
          heading: s._(/*BTDS*/ ""),
          link: "https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events",
        },
        {
          description: s._(/*BTDS*/ ""),
          heading: s._(/*BTDS*/ ""),
          link: "https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api#batch-requests",
        },
      ]),
      B = Object.freeze({
        PAYLOAD_HELPER_LINK:
          "https://developers.facebook.com/docs/marketing-api/conversions-api/payload-helper",
        SERVER_API_DEV_DOC_CUSTOM_DATA_PARAMETERS_LINK:
          "https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/custom-data",
        SERVER_API_DEV_DOC_DEBUG_LINK:
          "https://developers.facebook.com/docs/marketing-api/conversions-api/support#debug",
        SERVER_API_DEV_DOC_EVENT_PARAMETERS_LINK:
          "https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event",
        SERVER_API_DEV_DOC_SEND_POST_REQUEST_LINK:
          "https://developers.facebook.com/docs/marketing-api/conversions-api#access-token",
        SERVER_API_DEV_DOC_USER_DATA_PARAMETERS_LINK:
          "https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters",
        SERVER_API_DEV_DOC_VERIFY_EVENTS_LINK:
          "https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api#verify",
        STANDARD_EVENTS_HELP_DOC_LINK:
          "/business/help/402791146561655?id=1205376682832142",
      }),
      W = 300,
      q = u("184789"),
      U = Object.freeze({
        BUTTON_LABEL: s._(/*BTDS*/ ""),
        DESCRIPTION: s._(/*BTDS*/ ""),
        HEADING: s._(/*BTDS*/ ""),
        TOOLTIP_TEXT: s._(/*BTDS*/ ""),
      }),
      V = u("184788"),
      H = u("184790"),
      G = s._(/*BTDS*/ "");
    ((l.AdsEventsManagerEngChecklistSteps = c),
      (l.CHEVRON_RIGHT = o(
        "meta-brand-caret-right-outline-24",
      ).metaBrandCaretRightOutline24),
      (l.STEP_HEADING_LEVEL = d),
      (l.SUB_HEADING_LEVEL = m),
      (l.ENG_CHECKLIST_TITLE = p),
      (l.stepperLabels = _),
      (l.LEARN_MORE = f),
      (l.GettingStartedStepContent = g),
      (l.GETTING_STARTED_LEARN_MORE_LINK = h),
      (l.ExploreIntegrationStepContent = y),
      (l.EXPLORE_INTEGRATION_CAPI_LEARN_MORE_LINK = C),
      (l.EXPLORE_INTEGRATION_SET_UP_PARAMETER_LEARN_MORE_LINK = b),
      (l.conversionsAPIGenerateAccessTokenContent = v),
      (l.GenerateAccessTokenStepContent = S),
      (l.SERVER_API_DEV_DOC_CREATE_ACCESS_TOKEN_LINK = R),
      (l.UNKNOWN_TIME = L),
      (l.getGenerateTokenHistoryRecordText = E),
      (l.SetUpEventsStepContent = I),
      (l.BuildPayloadSectionContent = T),
      (l.RESOURCES_HEADING = D),
      (l.EventsAndParametersListContent = x),
      (l.getEventHeading = P),
      (l.getEventDescription = N),
      (l.MOBILE_APP_INSTALL = M),
      (l.SendAppRequestDescription = w),
      (l.getAppPostRequest = A),
      (l.APP_REQUEST_SUCCESS_RESPONSE = F),
      (l.setUpEventsMoreInfoSectionList = O),
      (l.setUpEventsDevDocLink = B),
      (l.JSON_CODE_BLOCK_MAX_HEIGHT = W),
      (l.MANAGE_IMPLEMENTATION_IMAGE = q),
      (l.FinishImplementationStepContent = U),
      (l.FINISH_IMPLEMENTATION_IMAGE = V),
      (l.GET_STARTED_IMAGE = H),
      (l.GIVE_FEEDBACK_MODAL_HEADER = G));
  },
  226,
);
