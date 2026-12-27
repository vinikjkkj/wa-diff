__d(
  "S2SPayloadHelperServerEventFieldConfigs",
  [
    "fbt",
    "ConversionsAPIMarketerOnboardingFlowStrings",
    "S2SPayloadHelperAttributionDataFieldConfigs",
    "S2SPayloadHelperCustomDataFieldConfigs",
    "S2SPayloadHelperServerEventAppDataFieldConfigs",
    "S2SPayloadHelperServerEventConfigAssets",
    "S2SPayloadHelperServerFieldConfig",
    "S2SPayloadHelperUserDataFieldConfigs",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p = m || (m = o("react")),
      _ = Object.freeze({
        getAppServerEventFieldConfig: function (t, n, o) {
          var e, a;
          return (
            (e = {}),
            (e.event_id = {
              description: (a = r("S2SPayloadHelperServerEventConfigAssets"))
                .TYPE_STRING,
              example: "event.id.123",
              isOptional: !0,
              key: "event_id",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.event_source_url = {
              description: a.TYPE_STRING,
              example: "http://jaspers-market.com/product/123",
              isOptional: !0,
              key: "event_source_url",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.opt_out = {
              description: a.TYPE_BOOLEAN,
              example: "True",
              isOptional: !0,
              key: "opt_out",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.data_processing_options = {
              description: a.TYPE_ARRAY_OF_STRING,
              example: "['LDU']",
              isOptional: !0,
              key: "data_processing_options",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.data_processing_options_country = {
              description: a.TYPE_INT,
              example: "0",
              isOptional: !0,
              key: "data_processing_options_country",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.data_processing_options_state = {
              description: a.TYPE_INT,
              example: "0",
              isOptional: !0,
              key: "data_processing_options_state",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.event_time = {
              description: a.TYPE_INT,
              example: t,
              isOptional: !1,
              key: "event_time",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.event_name = {
              description: a.TYPE_STRING,
              example: "Purchase",
              isOptional: !1,
              key: "event_name",
              tooltipInfo: a.getEventNameReference(n, o),
            }),
            (e.action_source = {
              description: a.TYPE_STRING,
              example: "app",
              isOptional: !1,
              key: "action_source",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            e
          );
        },
        getCustomerInfoRequiredMessagingParameterConfig: function (t) {
          var e,
            n,
            a,
            i =
              ((e = {}),
              (e.ctwa_clid = {
                description: r("S2SPayloadHelperServerEventConfigAssets")
                  .TYPE_STRING_AND_DO_NOT_HASH,
                friendlyName: (a = o(
                  "ConversionsAPIMarketerOnboardingFlowStrings",
                )).CustomerInfoParametersFriendlyName.CTWA_CLID,
                key: "ctwa_clid",
                paramDescription:
                  a.SelectParametersContent.REQUIRED_WHATSAPP_CONVERSIONS_API,
                tooltipInfo: s._(/*BTDS*/ ""),
              }),
              (e.page_scoped_user_id = {
                description: r("S2SPayloadHelperServerEventConfigAssets")
                  .TYPE_STRING_AND_DO_NOT_HASH,
                friendlyName:
                  a.CustomerInfoParametersFriendlyName.PAGE_SCOPED_USER_ID,
                key: "page_scoped_user_id",
                paramDescription:
                  a.SelectParametersContent.REQUIRED_MESSENGER_CONVERSIONS_API,
                tooltipInfo: s._(/*BTDS*/ ""),
              }),
              e);
          return t
            ? babelHelpers.extends(
                {},
                i,
                ((n = {}),
                (n.ig_account_id = {
                  description: r("S2SPayloadHelperServerEventConfigAssets")
                    .TYPE_STRING_AND_DO_NOT_HASH,
                  friendlyName: o("ConversionsAPIMarketerOnboardingFlowStrings")
                    .CustomerInfoParametersFriendlyName.IG_ACCOUNT_ID,
                  key: "ig_account_id",
                  paramDescription: o(
                    "ConversionsAPIMarketerOnboardingFlowStrings",
                  ).SelectParametersContent.REQUIRED_MESSENGER_CONVERSIONS_API,
                  tooltipInfo: s._(/*BTDS*/ ""),
                }),
                n),
              )
            : i;
        },
        getOfflineServerEventFieldConfig: function (t, n, o) {
          var e, a;
          return (
            (e = {}),
            (e.event_time = {
              description: (a = r("S2SPayloadHelperServerEventConfigAssets"))
                .TYPE_INT,
              example: t,
              isOptional: !1,
              key: "event_time",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.event_name = {
              description: a.TYPE_STRING,
              example: "Purchase",
              isOptional: !1,
              key: "event_name",
              tooltipInfo: a.getEventNameReference(n, o),
            }),
            (e.action_source = {
              description: a.TYPE_STRING,
              example: "app",
              isOptional: !1,
              key: "action_source",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.event_id = {
              description: a.TYPE_STRING,
              example: "event.id.123",
              isOptional: !0,
              key: "event_id",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.opt_out = {
              description: a.TYPE_BOOLEAN,
              example: "True",
              isOptional: !0,
              key: "opt_out",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.data_processing_options = {
              description: a.TYPE_ARRAY_OF_STRING,
              example: "['LDU']",
              isOptional: !0,
              key: "data_processing_options",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.data_processing_options_country = {
              description: a.TYPE_INT,
              example: "0",
              isOptional: !0,
              key: "data_processing_options_country",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.data_processing_options_state = {
              description: a.TYPE_INT,
              example: "0",
              isOptional: !0,
              key: "data_processing_options_state",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            e
          );
        },
        getServerEventAppDataExtInfoConfig: function () {
          return o("S2SPayloadHelperServerEventAppDataFieldConfigs")
            .SERVER_EVENT_APP_DATA_EXTINFO_CONFIG;
        },
        getServerEventAppDataFieldConfig: function (t, n) {
          var e,
            o,
            a =
              ((e = {}),
              (e.extinfo = {
                description: (o = r("S2SPayloadHelperServerEventConfigAssets"))
                  .TYPE_ARRAY_OF_STRING,
                example:
                  "['a2','com.some.app','771','Version 7.7.1','10.1.1','OnePlus6','en_US','GMT-1','TMobile','1920','1080','2.00','2','128','8','USA/New York']",
                isOptional: !0,
                key: s._(/*BTDS*/ ""),
                tooltipInfo: o.getAppEventsReference(t),
              }),
              (e.advertiser_tracking_enabled = {
                description: o.TYPE_BOOLEAN,
                example: "True",
                isOptional: !0,
                key: s._(/*BTDS*/ ""),
                tooltipInfo: o.getATEReference(n),
              }),
              e);
          return babelHelpers.extends({}, y, a);
        },
        getServerEventAppRequiredFieldConfig: function (t, n) {
          var e, o;
          return (
            (e = {}),
            (e.application_tracking_enabled = {
              description: (o = r("S2SPayloadHelperServerEventConfigAssets"))
                .TYPE_BOOLEAN,
              example: "True",
              isOptional: !1,
              key: s._(/*BTDS*/ ""),
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.extinfo = {
              description: o.TYPE_ARRAY_OF_STRING,
              example:
                "['a2','com.some.app','771','Version 7.7.1','10.1.1','OnePlus6','en_US','GMT-1','TMobile','1920','1080','2.00','2','128','8','USA/New York']",
              isOptional: !1,
              key: s._(/*BTDS*/ ""),
              tooltipInfo: o.getAppEventsReference(t),
            }),
            (e.advertiser_tracking_enabled = {
              description: o.TYPE_BOOLEAN,
              example: "True",
              isOptional: !1,
              key: s._(/*BTDS*/ ""),
              tooltipInfo: o.getATEReference(n),
            }),
            e
          );
        },
        getServerEventAttributionDataFieldConfig: function (t) {
          var e;
          return babelHelpers.extends(
            {},
            o("S2SPayloadHelperAttributionDataFieldConfigs")
              .SERVER_EVENT_ATTRIBUTION_DATA_FIELD_CONFIG,
            ((e = {}),
            (e.visit_time = {
              description: r("S2SPayloadHelperServerEventConfigAssets")
                .TYPE_INT,
              example: t,
              isOptional: !0,
              key: "visit_time",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.touchpoint_ts = {
              description: r("S2SPayloadHelperServerEventConfigAssets")
                .TYPE_INT,
              example: t,
              isOptional: !0,
              key: "touchpoint_ts",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            e),
          );
        },
        getServerEventCustomDataFieldConfig: function (t, n) {
          var e;
          n === void 0 && (n = !1);
          var a = babelHelpers.extends(
            {},
            o("S2SPayloadHelperCustomDataFieldConfigs")
              .SERVER_EVENT_CUSTOM_DATA_FIELD_CONFIG,
            ((e = {}),
            (e.currency = {
              description: r("S2SPayloadHelperServerEventConfigAssets")
                .TYPE_STRING,
              example: "USD",
              isOptional: !0,
              key: "currency",
              tooltipInfo: r(
                "S2SPayloadHelperServerEventConfigAssets",
              ).getCurrencyCodeReference(t),
            }),
            e),
          );
          return n ? babelHelpers.extends({}, g, a) : a;
        },
        getServerEventFieldsConfig: function (t, n, a) {
          var e, i;
          return babelHelpers.extends(
            {},
            o("S2SPayloadHelperServerFieldConfig").SERVER_EVENT_FIELDS_CONFIG,
            ((e = {}),
            (e.event_time = {
              description: (i = r("S2SPayloadHelperServerEventConfigAssets"))
                .TYPE_INT,
              example: t,
              isOptional: !1,
              key: "event_time",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.event_name = {
              description: i.TYPE_STRING,
              example: "Purchase",
              isOptional: !1,
              key: "event_name",
              tooltipInfo: i.getEventNameReference(n, a),
            }),
            (e.action_source = {
              description: i.TYPE_STRING,
              example: "app",
              isOptional: !1,
              key: "action_source",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            e),
          );
        },
        getServerEventMessagingRequiredFieldConfig: function () {
          var e;
          return (
            (e = {}),
            (e.messaging_channel = {
              description: r("S2SPayloadHelperServerEventConfigAssets")
                .TYPE_STRING,
              example: "messenger",
              isOptional: !1,
              key: s._(/*BTDS*/ ""),
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.page_id = {
              description: r("S2SPayloadHelperServerEventConfigAssets")
                .TYPE_STRING,
              example: "120406040960000",
              isOptional: !1,
              key: s._(/*BTDS*/ ""),
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            e
          );
        },
        getServerEventUnusedMessagingCustomDataFieldConfig: function () {
          return f;
        },
        getServerEventUserDataFieldConfig: function (t, n, a) {
          var e;
          a === void 0 && (a = !0);
          var i = babelHelpers.extends(
            {},
            o("S2SPayloadHelperUserDataFieldConfigs")
              .SERVER_EVENT_USER_DATA_FIELDS_CONFIG,
            ((e = {}),
            (e.external_id = {
              description: r("S2SPayloadHelperServerEventConfigAssets")
                .TYPE_STRING_AND_MUST_BE_HASHED,
              example: "12345",
              isMultiValue: !0,
              isOptional: !0,
              key: s._(/*BTDS*/ ""),
              shouldBeHashed: !0,
              tooltipInfo: r(
                "S2SPayloadHelperServerEventConfigAssets",
              ).getExternalIDReference(t),
            }),
            (e.fbc = {
              description: r("S2SPayloadHelperServerEventConfigAssets")
                .TYPE_STRING_AND_DO_NOT_HASH,
              example:
                "fb.1.1558723201720.IwAR1ZsiojLiRCkaLpM148e26EnvRPIM7MOMeZqSYvxvulw_K9RCuJwcuZ_Co",
              isOptional: !0,
              key: s._(/*BTDS*/ ""),
              tooltipInfo: r(
                "S2SPayloadHelperServerEventConfigAssets",
              ).getFbcReference(n),
            }),
            (e.fbp = {
              description: r("S2SPayloadHelperServerEventConfigAssets")
                .TYPE_STRING_AND_DO_NOT_HASH,
              example: "fb.1.1558571054389.1098115397",
              isOptional: !0,
              key: s._(/*BTDS*/ ""),
              tooltipInfo: r(
                "S2SPayloadHelperServerEventConfigAssets",
              ).getFbpReference(n),
            }),
            e),
          );
          return a ? babelHelpers.extends({}, h, i) : i;
        },
        getServerOriginalEventDataFieldConfig: function (t, n, o) {
          var e, a;
          return (
            (e = {}),
            (e.event_time = {
              description: (a = r("S2SPayloadHelperServerEventConfigAssets"))
                .TYPE_INT,
              example: t,
              isOptional: !0,
              key: "event_time",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.event_name = {
              description: a.TYPE_STRING,
              example: "Purchase",
              isOptional: !0,
              key: "event_name",
              tooltipInfo: a.getEventNameReference(n, o),
            }),
            (e.event_id = {
              description: a.TYPE_STRING,
              example: "event.id.123",
              isOptional: !0,
              key: "event_id",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            (e.order_id = {
              description: a.TYPE_STRING,
              example: "order.id.123",
              isOptional: !0,
              key: "order_id",
              tooltipInfo: s._(/*BTDS*/ ""),
            }),
            e
          );
        },
      }),
      f =
        ((e = {}),
        (e.search_string = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "Shoes",
          isOptional: !0,
          key: "search_string",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.status = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "registered",
          isOptional: !0,
          key: "status",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.success = {
          description: r("S2SPayloadHelperServerEventConfigAssets")
            .TYPE_BOOLEAN,
          example: "True",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.registration_method = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "Email",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.event_source_url = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "http://jaspers-market.com/product/123",
          isOptional: !1,
          key: "event_source_url",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        e),
      g =
        ((u = {}),
        (u.description = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "value",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (u.level = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "5",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (u.max_rating_value = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_INT,
          example: "1",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (u.payment_info_available = {
          description: r("S2SPayloadHelperServerEventConfigAssets")
            .TYPE_BOOLEAN,
          example: "True",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (u.registration_method = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "Email",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (u.success = {
          description: r("S2SPayloadHelperServerEventConfigAssets")
            .TYPE_BOOLEAN,
          example: "True",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        u),
      h =
        ((c = {}),
        (c.anon_id = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "anon_id_value",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (c.madid = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "advertiser_id",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        c),
      y =
        ((d = {}),
        (d.application_tracking_enabled = {
          description: r("S2SPayloadHelperServerEventConfigAssets")
            .TYPE_BOOLEAN,
          example: "True",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (d.campaign_ids = {
          description: r("S2SPayloadHelperServerEventConfigAssets").TYPE_STRING,
          example: "123abcd4Def-8A-gHIJKlm",
          isOptional: !0,
          key: s._(/*BTDS*/ ""),
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        d);
    l.default = _;
  },
  226,
);
