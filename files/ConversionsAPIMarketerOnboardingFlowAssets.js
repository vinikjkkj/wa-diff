__d(
  "ConversionsAPIMarketerOnboardingFlowAssets",
  [
    "$InternalEnum",
    "AdsEventsManagerContextualBestPracticeFbt",
    "AdsPixelSetupUtils",
    "AppConstants.brands",
    "BusinessManagerGraphAPI.brands",
    "BusinessRole",
    "ConversionsAPIEmailStatus",
    "ConversionsAPIMarketerOnboardingFlowStrings",
    "DateConsts",
    "GeoLink.react",
    "S2SPayloadHelperServerEventConfigAssets",
    "S2SPayloadHelperServerEventFieldConfigs",
    "ServerTimeData",
    "SignalsConversionsAPIAddedBusinessUserAction",
    "UnifiedStandardEventDetails",
    "UserAPIConverter.brands",
    "emptyFunction",
    "immutable",
    "meta-brand-checkmark-circle-filled-16",
    "meta-brand-exclamation-triangle-filled-16",
    "meta-brand-shopping-bag-filled-16",
    "meta-brand-tag-star-outline-16",
    "objectEntries",
    "observeRuntimeType",
    "promiseDone",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k = E || (E = o("react")),
      I = Math.floor(
        r("ServerTimeData").serverTime / o("DateConsts").MS_PER_SEC,
      ).toString(),
      T = n("$InternalEnum").Mirrored([
        "OVERVIEW",
        "SELECT_PIXEL",
        "SELECT_EVENTS",
        "SELECT_PARAMETERS",
        "REVIEW_SETUP",
        "SEND_INSTRUCTIONS",
      ]),
      D = n("$InternalEnum").Mirrored(["WEB", "APP", "OFFLINE", "MESSAGING"]),
      x = "SUCCESS",
      $ = {
        ADMIN_ROLE: "ADMIN_ROLE",
        BIZ_INVITE_SEND_FAIL: "BIZ_INVITE_SEND_FAIL",
        BIZ_INVITE_SEND_SUCCESS: "BIZ_INVITE_SEND_SUCCESS",
        DEVELOPER_ROLE: "DEVELOPER_ROLE",
        DEVELOPER_SEND_EMAIL: "DEVELOPER_SEND_EMAIL",
        ENG_CHECKLIST_EMAIL_SEND_FAIL: "ENG_CHECKLIST_EMAIL_SEND_FAIL",
        ENG_CHECKLIST_EMAIL_SEND_SUCCESS: "ENG_CHECKLIST_EMAIL_SEND_SUCCESS",
        EXISTING_BUSINESS_USER: "EXISTING_BUSINESS_USER",
        NEW_BUSINESS_USER: "NEW_BUSINESS_USER",
      },
      P = r("immutable").Map(
        ((e = {}),
        (e.ct = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.CITY),
        (e.client_ip_address = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.CLIENT_IP_ADDRESS),
        (e.client_user_agent = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.CLIENT_USER_AGENT),
        (e.country = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.COUNTRY),
        (e.db = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.DATE_OF_BIRTH),
        (e.em = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.EMAIL),
        (e.external_id = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.EXTERNAL_ID),
        (e.fbc = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.CLICK_ID),
        (e.fbp = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.BROWSER_ID),
        (e.fn = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.FIRST_NAME),
        (e.ge = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.GENDER),
        (e.ln = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.LAST_NAME),
        (e.ph = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.PHONE),
        (e.st = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.STATE),
        (e.subscription_id = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.SUBSCRIPTION_ID),
        (e.zp = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).CustomerInfoParametersFriendlyName.ZIP_CODE),
        e),
      ),
      N = P.merge(
        r("immutable").Map(
          ((s = {}),
          (s.anon_id = o(
            "ConversionsAPIMarketerOnboardingFlowStrings",
          ).CustomerInfoParametersFriendlyName.ANONYMOUS_ID),
          (s.madid = o(
            "ConversionsAPIMarketerOnboardingFlowStrings",
          ).CustomerInfoParametersFriendlyName.MOBILE_ADVERTISER_ID),
          s),
        ),
      ),
      M = r("immutable").OrderedMap(
        ((u = {}),
        (u.event_time = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.EVENT_TIME),
        (u.event_name = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.EVENT_NAME),
        (u.event_source_url = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.EVENT_SOURCE_URL),
        (u.action_source = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.ACTION_SOURCE),
        (u.event_id = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.EVENT_ID),
        (u.opt_out = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.OPT_OUT),
        (u.data_processing_options = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.DATA_PROCESSING_OPTIONS),
        (u.data_processing_options_country = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.DATA_PROCESSING_OPTIONS_COUNTRY),
        (u.data_processing_options_state = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.DATA_PROCESSING_OPTIONS_STATE),
        u),
      ),
      w = r("immutable").OrderedMap(
        ((c = {}),
        (c.event_time = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.EVENT_TIME),
        (c.event_name = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.EVENT_NAME),
        (c.action_source = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.ACTION_SOURCE),
        (c.event_id = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.EVENT_ID),
        (c.opt_out = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.OPT_OUT),
        (c.data_processing_options = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.DATA_PROCESSING_OPTIONS),
        (c.data_processing_options_country = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.DATA_PROCESSING_OPTIONS_COUNTRY),
        (c.data_processing_options_state = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventParametersFriendlyName.DATA_PROCESSING_OPTIONS_STATE),
        c),
      ),
      A = r("immutable").Map(
        ((d = {}),
        (d.currency = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CURRENCY),
        (d.content_category = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENT_CATEGORY),
        (d.content_ids = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENT_IDS),
        (d.content_name = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENT_NAME),
        (d.content_type = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENT_TYPE),
        (d.contents = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENTS),
        (d.delivery_category = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.DELIVERY_CATEGORY),
        (d.num_items = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.NUM_ITEMS),
        (d.order_id = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.ORDER_ID),
        (d.value = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.VALUE),
        (d.predicted_ltv = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.PREDICTED_LTV),
        (d.search_string = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.SEARCH_STRING),
        (d.status = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.STATUS),
        d),
      ),
      F = A.merge(
        r("immutable").Map(
          ((m = {}),
          (m.description = o(
            "ConversionsAPIMarketerOnboardingFlowStrings",
          ).ServerEventCustomParametersFriendlyName.DESCRIPTION),
          (m.level = o(
            "ConversionsAPIMarketerOnboardingFlowStrings",
          ).ServerEventCustomParametersFriendlyName.LEVEL),
          (m.max_rating_value = o(
            "ConversionsAPIMarketerOnboardingFlowStrings",
          ).ServerEventCustomParametersFriendlyName.MAX_RATING_VALUE),
          (m.payment_info_available = o(
            "ConversionsAPIMarketerOnboardingFlowStrings",
          ).ServerEventCustomParametersFriendlyName.PAYMENT_INFO_AVAILABLE),
          (m.registration_method = o(
            "ConversionsAPIMarketerOnboardingFlowStrings",
          ).ServerEventCustomParametersFriendlyName.REGISTRATION_METHOD),
          (m.success = o(
            "ConversionsAPIMarketerOnboardingFlowStrings",
          ).ServerEventCustomParametersFriendlyName.SUCCESS),
          m),
        ),
      ),
      O = r("immutable").Map(
        ((p = {}),
        (p.currency = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CURRENCY),
        (p.content_category = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENT_CATEGORY),
        (p.content_ids = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENT_IDS),
        (p.content_name = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENT_NAME),
        (p.content_type = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENT_TYPE),
        (p.contents = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.CONTENTS),
        (p.delivery_category = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.DELIVERY_CATEGORY),
        (p.description = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.DESCRIPTION),
        (p.level = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.LEVEL),
        (p.max_rating_value = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.MAX_RATING_VALUE),
        (p.num_items = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.NUM_ITEMS),
        (p.order_id = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.ORDER_ID),
        (p.value = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.VALUE),
        (p.payment_info_available = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.PAYMENT_INFO_AVAILABLE),
        (p.predicted_ltv = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.PREDICTED_LTV),
        (p.registration_method = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.REGISTRATION_METHOD),
        (p.search_string = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.SEARCH_STRING),
        (p.status = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.STATUS),
        (p.success = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventCustomParametersFriendlyName.SUCCESS),
        p),
      ),
      B = r("immutable").Map(
        ((_ = {}),
        (_.extinfo = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventAppParametersFriendlyName.EXTENDED_DEVICE_INFO),
        (_.application_tracking_enabled = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventAppParametersFriendlyName.APPLICATION_TRACKING_ENABLED),
        (_.advertiser_tracking_enabled = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventAppParametersFriendlyName.ADVERTISER_TRACKING_ENABLED),
        _),
      ),
      W = r("immutable").Map(
        ((f = {}),
        (f.messaging_channel = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventMessagingParametersFriendlyName.MESSAGING_CHANNEL),
        (f.page_id = o(
          "ConversionsAPIMarketerOnboardingFlowStrings",
        ).ServerEventMessagingParametersFriendlyName.PAGE_ID),
        f),
      ),
      q = r("immutable").Map({
        city: 6,
        ct: 6,
        db: 3,
        em: 0,
        email: 0,
        f_name: 5,
        fn: 5,
        ge: 2,
        gen: 2,
        l_name: 4,
        ln: 4,
        ph: 1,
        phone: 1,
        st: 7,
        state: 7,
        zip: 8,
        zip_code: 8,
        zp: 8,
      }),
      U = r("immutable").Map(
        ((g = {}),
        (g.ct = 6),
        (g.client_ip_address = 11),
        (g.client_user_agent = 12),
        (g.country = 9),
        (g.db = 3),
        (g.em = 0),
        (g.external_id = 10),
        (g.fbc = 13),
        (g.fbp = 14),
        (g.fn = 5),
        (g.ge = 2),
        (g.ln = 4),
        (g.ph = 1),
        (g.st = 7),
        (g.subscription_id = 15),
        (g.zp = 8),
        g),
      ),
      V = U.merge(
        r("immutable").Map(((h = {}), (h.anon_id = 18), (h.madid = 19), h)),
      ),
      H = r("immutable").Map(
        ((y = {}),
        (y.fbc = 13),
        (y.fbp = 14),
        (y.client_ip_address = 11),
        (y.client_user_agent = 12),
        y),
      ),
      G = r("immutable").Map(
        ((C = {}),
        (C.ct = 6),
        (C.client_ip_address = 11),
        (C.client_user_agent = 12),
        (C.country = 9),
        (C.db = 3),
        (C.em = 0),
        (C.external_id = 10),
        (C.fbc = 13),
        (C.fbp = 14),
        (C.fn = 5),
        (C.ge = 2),
        (C.ln = 4),
        (C.ph = 1),
        (C.st = 7),
        (C.subscription_id = 15),
        (C.zp = 8),
        C),
      ),
      z = r("immutable").Map(
        ((b = {}),
        (b.anon_id = 18),
        (b.ct = 6),
        (b.country = 9),
        (b.db = 3),
        (b.em = 0),
        (b.external_id = 10),
        (b.fn = 5),
        (b.ge = 2),
        (b.ln = 4),
        (b.madid = 19),
        (b.ph = 1),
        (b.st = 7),
        (b.subscription_id = 15),
        (b.zp = 8),
        b),
      ),
      j = r("immutable").Map(
        ((v = {}),
        (v.ct = 6),
        (v.country = 9),
        (v.db = 3),
        (v.em = 0),
        (v.external_id = 10),
        (v.fn = 5),
        (v.ge = 2),
        (v.ln = 4),
        (v.ph = 1),
        (v.st = 7),
        (v.subscription_id = 15),
        (v.zp = 8),
        v),
      ),
      K = r("immutable").Map(
        ((S = {}),
        (S.ctwa_clid = 21),
        (S.page_scoped_user_id = 20),
        (S.ig_account_id = 22),
        S),
      ),
      Q =
        ((R = {}),
        (R[6] = "ct"),
        (R[11] = "client_ip_address"),
        (R[12] = "client_user_agent"),
        (R[9] = "country"),
        (R[3] = "db"),
        (R[0] = "em"),
        (R[10] = "external_id"),
        (R[13] = "fbc"),
        (R[14] = "fbp"),
        (R[5] = "fn"),
        (R[2] = "ge"),
        (R[4] = "ln"),
        (R[1] = "ph"),
        (R[7] = "st"),
        (R[15] = "subscription_id"),
        (R[8] = "zp"),
        (R[16] = "fb_login_id"),
        (R[21] = "ctwa_clid"),
        (R[20] = "page_scoped_user_id"),
        R),
      X = babelHelpers.extends(
        {},
        Q,
        ((L = {}), (L[18] = "anon_id"), (L[19] = "madid"), L),
      ),
      Y = {
        color: "success",
        icon: o("meta-brand-checkmark-circle-filled-16")
          .metaBrandCheckmarkCircleFilled16,
      },
      J = {
        color: "warning",
        icon: o("meta-brand-exclamation-triangle-filled-16")
          .metaBrandExclamationTriangleCautionTriangleFilled16,
      },
      Z = function (t) {
        return q.has(t) ? q.get(t) : null;
      };
    function ee() {
      var e = o("AdsPixelSetupUtils").getEventCategories(),
        t = r("immutable").Map();
      return (
        e.map(function (e) {
          t = t.set(e.id, { friendlyName: e.friendlyName, id: e.id });
        }),
        t
      );
    }
    function te() {
      var e = o("AdsPixelSetupUtils").getEventSetupDetails(),
        t = ee(),
        n = r("immutable").Map();
      return (
        t
          .keySeq()
          .toArray()
          .map(function (t) {
            var a = o("AdsPixelSetupUtils").getStandardEventListByCategory(t);
            a.map(function (t) {
              n = n.set(t, {
                eventID: t,
                friendlyName: e[t].label,
                icon: r("UnifiedStandardEventDetails")[t].icon.vector,
              });
            });
          }),
        n
      );
    }
    function ne(e, t) {
      return (
        t === void 0 && (t = !1),
        {
          customDataParameters: ae({
            customDataParameters: null,
            eventName: e,
            includeExtraField: t,
          }),
          eventID: 0,
          eventName: e,
          eventSourceURL: 0,
          optOut: 0,
          userDataParameters: ie(null, t),
        }
      );
    }
    function re(e, t) {
      var n = {};
      if (e != null) {
        if (t != null) return oe(e, t);
        e.valueSeq()
          .toArray()
          .map(function (e) {
            n[e.eventName] = {
              customDataParameters: ae({
                customDataParameters:
                  e == null ? void 0 : e.customDataParameters,
                eventName: e.eventName,
                includeExtraField: !1,
              }),
              eventID: e.eventID,
              eventName: e.eventName,
              eventSourceURL: e.eventSourceURL,
              optOut: e.optOut,
              userDataParameters: ie(e.userDataParameters, !1, !1),
            };
          });
      }
      return n;
    }
    function oe(e, t) {
      var n = {},
        r = e
          .valueSeq()
          .toArray()
          .find(function (e) {
            return e.eventName === t;
          });
      return (
        (n[t] =
          r != null
            ? {
                customDataParameters: ae({
                  customDataParameters:
                    r == null ? void 0 : r.customDataParameters,
                  eventName: r.eventName,
                }),
                eventID: r.eventID,
                eventName: r.eventName,
                eventSourceURL: r.eventSourceURL,
                optOut: r.optOut,
                userDataParameters: ie(r.userDataParameters),
              }
            : {
                customDataParameters: ae({ eventName: t }),
                eventID: 0,
                eventName: t,
                eventSourceURL: 0,
                optOut: 0,
                userDataParameters: ie(),
              }),
        n
      );
    }
    function ae(e) {
      var t = e.customDataParameters,
        n = e.eventName,
        r = e.includeExtraField,
        o = r === void 0 ? !1 : r,
        a = e.selectedActionSource,
        i = pe(a),
        l = {};
      return (
        t != null &&
          t
            .entrySeq()
            .toArray()
            .map(function (e) {
              var t = e[0];
              l[t.toString()] = !0;
            }),
        M.entrySeq()
          .toArray()
          .map(function (e) {
            var n,
              r = e[0];
            l[r.toString()] =
              (t != null && t.has(r.toString())) ||
              !((n = i.get(r)) != null && n.isOptional);
          }),
        (o ? F : A)
          .entrySeq()
          .toArray()
          .map(function (e) {
            var n = e[0];
            l[n.toString()] = t != null && t.has(n.toString());
          }),
        o &&
          B.entrySeq()
            .toArray()
            .map(function (e) {
              var n = e[0];
              l[n.toString()] = t != null && t.has(n.toString());
            }),
        n === "Purchase" && ((l.currency = !0), (l.value = !0)),
        l
      );
    }
    function ie(e, t, n) {
      (t === void 0 && (t = !1), n === void 0 && (n = !1));
      var r = me(!1, n),
        o = {};
      return (
        (t ? V : U)
          .entrySeq()
          .toArray()
          .forEach(function (n) {
            var a,
              i = n[0],
              l = n[1];
            o[i] =
              (e != null && e.has(l)) ||
              (!t && !((a = r.get(i)) != null && a.isOptional));
          }),
        o
      );
    }
    function le(e, t) {
      var n = G;
      t === D.APP ? (n = z) : t === D.OFFLINE && (n = j);
      var r = {};
      return (
        n
          .entrySeq()
          .toArray()
          .forEach(function (t) {
            var n = t[0],
              o = t[1];
            r[n] = e != null && e.has(o);
          }),
        t === D.MESSAGING &&
          K.entrySeq()
            .toArray()
            .forEach(function (e) {
              var t = e[0];
              r[t] = !0;
            }),
        r
      );
    }
    function se(e, t) {
      t === void 0 && (t = !1);
      var n = r("immutable").Set();
      return (
        (t ? V : U)
          .entrySeq()
          .toArray()
          .forEach(function (t) {
            var r = t[0],
              o = t[1];
            e[r] && (n = n.add(o));
          }),
        K.entrySeq()
          .toArray()
          .forEach(function (t) {
            var r = t[0],
              o = t[1];
            e[r] && (n = n.add(o));
          }),
        n
      );
    }
    function ue(e) {
      var t = e.curEvent,
        n = e.existingSetup;
      if (n != null) {
        var r = n
          .valueSeq()
          .toArray()
          .find(function (e) {
            return e.eventName === t;
          });
        return r != null
          ? {
              customDataParameters: ae({
                customDataParameters: r.customDataParameters,
                eventName: t,
                includeExtraField: !1,
              }),
              eventID: r.eventID,
              eventName: r.eventName,
              eventSourceURL: r.eventSourceURL,
              optOut: r.optOut,
              userDataParameters: ie(r.userDataParameters, !1),
            }
          : ne(t, !1);
      }
      return ne(t, !1);
    }
    var ce = k.jsx(r("GeoLink.react"), {
        href: r("S2SPayloadHelperServerEventConfigAssets")
          .EXTERNAL_ID_REFERENCE,
        onClick: r("emptyFunction"),
        target: "_blank",
        children: r("S2SPayloadHelperServerEventConfigAssets")
          .EXTERNAL_ID_REFERENCE_STRING,
      }),
      de = k.jsx(r("GeoLink.react"), {
        href: r("S2SPayloadHelperServerEventConfigAssets")
          .FBC_AND_FBP_REFERENCE,
        onClick: r("emptyFunction"),
        target: "_blank",
        children: r("S2SPayloadHelperServerEventConfigAssets")
          .FBC_AND_FBP_REFERENCE_STRING,
      });
    function me(e, t) {
      (e === void 0 && (e = !1), t === void 0 && (t = !1));
      var n = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventUserDataFieldConfig(ce, de, e),
        o = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getCustomerInfoRequiredMessagingParameterConfig(t),
        a = r(
          "S2SPayloadHelperServerEventConfigAssets",
        ).TYPE_STRING_AND_MUST_BE_HASHED,
        i = r("immutable").Map();
      return (
        (e ? N : P)
          .entrySeq()
          .toArray()
          .map(function (e) {
            var t = e[0],
              r = e[1];
            i = i.set(t, {
              friendlyName: r,
              fromCookie: t === "fbp" || t === "fbc",
              hashed: n[t].description === a,
              isOptional: n[t].isOptional,
              key: n[t].key,
              tooltipInfo: n[t].tooltipInfo,
            });
          }),
        r("objectEntries")(o).map(function (e) {
          var t = e[0],
            n = e[1];
          i = i.set(t, {
            friendlyName: n.friendlyName,
            fromCookie: t === "fbp" || t === "fbc",
            hashed: o[t].description === a,
            isOptional: !1,
            key: o[t].key,
            tooltipInfo: o[t].tooltipInfo,
          });
        }),
        i
      );
    }
    function pe(e) {
      var t = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventFieldsConfig(I),
        n = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventMessagingRequiredFieldConfig(),
        o = r("immutable").OrderedMap();
      return (
        M.entrySeq()
          .toArray()
          .map(function (e) {
            var n = e[0],
              r = e[1];
            o = o.set(n.toString(), {
              friendlyName: r,
              isOptional: t[n].isOptional,
              key: t[n].key,
              tooltipInfo: t[n].tooltipInfo,
            });
          }),
        e === D.MESSAGING &&
          W.entrySeq()
            .toArray()
            .map(function (e) {
              var t = e[0],
                r = e[1];
              o = o.set(t.toString(), {
                friendlyName: r,
                isAppOnly: !0,
                isOptional: n[t].isOptional,
                key: n[t].key,
                tooltipInfo: n[t].tooltipInfo,
              });
            }),
        o
      );
    }
    function _e() {
      var e = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getAppServerEventFieldConfig(I),
        t = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventAppRequiredFieldConfig(ye, Ce),
        n = r("immutable").OrderedMap();
      return (
        B.entrySeq()
          .toArray()
          .map(function (e) {
            var r = e[0],
              o = e[1];
            n = n.set(r.toString(), {
              friendlyName: o,
              isAppOnly: !0,
              isOptional: t[r].isOptional,
              key: t[r].key,
              tooltipInfo: t[r].tooltipInfo,
            });
          }),
        M.entrySeq()
          .toArray()
          .map(function (t) {
            var r = t[0],
              o = t[1];
            n = n.set(r.toString(), {
              friendlyName: o,
              isOptional: e[r].isOptional,
              key: e[r].key,
              tooltipInfo: e[r].tooltipInfo,
            });
          }),
        n
      );
    }
    function fe() {
      var e = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getAppServerEventFieldConfig(I),
        t = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventMessagingRequiredFieldConfig(),
        n = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventUnusedMessagingCustomDataFieldConfig(),
        o = r("immutable").OrderedMap();
      return (
        W.entrySeq()
          .toArray()
          .map(function (e) {
            var n = e[0],
              r = e[1];
            o = o.set(n.toString(), {
              friendlyName: r,
              isAppOnly: !0,
              isOptional: t[n].isOptional,
              key: t[n].key,
              tooltipInfo: t[n].tooltipInfo,
            });
          }),
        M.entrySeq()
          .toArray()
          .map(function (t) {
            var r = t[0],
              a = t[1];
            n[r] === void 0 &&
              (o = o.set(r.toString(), {
                friendlyName: a,
                isOptional: e[r].isOptional,
                key: e[r].key,
                tooltipInfo: e[r].tooltipInfo,
              }));
          }),
        o
      );
    }
    function ge() {
      var e = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getOfflineServerEventFieldConfig(I),
        t = r("immutable").OrderedMap();
      return (
        w
          .entrySeq()
          .toArray()
          .map(function (n) {
            var r = n[0],
              o = n[1];
            t = t.set(r.toString(), {
              friendlyName: o,
              isOptional: e[r].isOptional,
              key: e[r].key,
              tooltipInfo: e[r].tooltipInfo,
            });
          }),
        t
      );
    }
    var he = k.jsx(r("GeoLink.react"), {
        href: r("S2SPayloadHelperServerEventConfigAssets")
          .ISO_4217_CURRENCY_CODES,
        onClick: r("emptyFunction"),
        target: "_blank",
        children: r("S2SPayloadHelperServerEventConfigAssets")
          .ISO_4217_CURRENCY_CODES_STRING,
      }),
      ye = k.jsx(r("GeoLink.react"), {
        href: r("S2SPayloadHelperServerEventConfigAssets")
          .APP_EVENTS_API_REFERENCE,
        onClick: r("emptyFunction"),
        target: "_blank",
        children: r("S2SPayloadHelperServerEventConfigAssets")
          .APP_EVENTS_API_REFERENCE_STRING,
      }),
      Ce = k.jsx(r("GeoLink.react"), {
        href: r("S2SPayloadHelperServerEventConfigAssets")
          .APP_ATE_REFERENCE_EXAMPLE_LINK,
        onClick: r("emptyFunction"),
        target: "_blank",
        children: r("S2SPayloadHelperServerEventConfigAssets")
          .APP_ATE_REFERENCE_EXAMPLE_LINK_STRING,
      });
    function be(e) {
      e === void 0 && (e = !1);
      var t = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventCustomDataFieldConfig(he, e),
        n = r("immutable").Map();
      if (
        ((e ? F : A)
          .entrySeq()
          .toArray()
          .map(function (e) {
            var r = e[0],
              o = e[1];
            n = n.set(r.toString(), {
              friendlyName: o,
              isOptional: t[r].isOptional,
              key: t[r].key,
              tooltipInfo: t[r].tooltipInfo,
            });
          }),
        e)
      ) {
        var o = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventAppDataFieldConfig(ye, Ce);
        B.entrySeq()
          .toArray()
          .map(function (e) {
            var t = e[0],
              r = e[1];
            n = n.set(t.toString(), {
              friendlyName: r,
              isAppOnly: !0,
              isOptional: o[t].isOptional,
              key: o[t].key,
              tooltipInfo: o[t].tooltipInfo,
            });
          });
      }
      return n;
    }
    function ve(e, t, n, r) {
      var o, a;
      if ((r === void 0 && (r = !1), t == null || !t.has(n))) return !1;
      var i = r ? V : U,
        l = i.get(e);
      return l == null
        ? !1
        : (o = (a = t.get(n)) == null ? void 0 : a.userDataParameters.has(l)) !=
            null
          ? o
          : !1;
    }
    function Se(e) {
      var t = te().keySeq().toArray(),
        n = [],
        r = [];
      return (
        e.map(function (e) {
          t.includes(e) ? n.push(e) : r.push(e);
        }),
        n.sort(),
        r.sort(),
        n.concat(r)
      );
    }
    function Re(e, t) {
      var n, o;
      t === void 0 && (t = !1);
      var a = t ? V : U,
        i = a.keySeq().groupBy(function (t) {
          var n = a.get(t);
          return n != null && e.has(n);
        });
      return [].concat(
        ((n = i.get(!0)) != null ? n : r("immutable").List()).toArray().sort(),
        ((o = i.get(!1)) != null ? o : r("immutable").List()).toArray().sort(),
      );
    }
    function Le(e) {
      var t = e.actionSource,
        n = e.existingSetup,
        r = e.includeExtraField,
        o = r === void 0 ? !1 : r,
        a = e.orderedSelectedEvents,
        i = {},
        l = H.keySeq().toArray();
      return (
        a.forEach(function (e) {
          var r, a;
          if (
            n != null &&
            n.has(e) &&
            ((r = n.get(e)) == null ? void 0 : r.userDataParameters.size) !== 0
          ) {
            var s = n.get(e);
            s != null && s.userDataParameters
              ? (a = Re(s.userDataParameters, o))
              : (a = []);
          } else a = (o ? V : U).keySeq().toArray().sort();
          (t === D.MESSAGING &&
            (a = a.filter(function (e) {
              return !l.includes(e);
            })),
            (i[e] = a));
        }),
        i
      );
    }
    function Ee(e, t) {
      var n = Object.keys(
        r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventUnusedMessagingCustomDataFieldConfig(),
      );
      return t === D.MESSAGING
        ? e.filter(function (e) {
            return !n.includes(e);
          })
        : e;
    }
    function ke(e, t) {
      var n = H.keySeq().toArray();
      return t === D.MESSAGING
        ? e.filter(function (e) {
            return !n.includes(e);
          })
        : e;
    }
    function Ie(e, t) {
      var n,
        r,
        a,
        i = e.customDataParameters.event_id,
        l = e.userDataParameters.client_ip_address,
        s = e.userDataParameters.em,
        u = e.userDataParameters.ph,
        c = {
          client_ip_address: {
            description: (r = o(
              "AdsEventsManagerContextualBestPracticeFbt",
            )).getMarketerAssessmentConfigBestPracticeEntryString(
              (a = o("ConversionsAPIMarketerOnboardingFlowStrings"))
                .CustomerInfoParametersFriendlyName.IP_ADDRESS,
              l,
            ),
            isChecked: l,
          },
          em: {
            description: r.getMarketerAssessmentConfigBestPracticeEntryString(
              a.CustomerInfoParametersFriendlyName.EMAIL,
              s,
            ),
            isChecked: s,
          },
          event_id: {
            description: r.getMarketerAssessmentConfigBestPracticeEntryString(
              a.ServerEventParametersFriendlyName.EVENT_ID,
              i,
            ),
            isChecked: i,
          },
          ph: {
            description: r.getMarketerAssessmentConfigBestPracticeEntryString(
              a.CustomerInfoParametersFriendlyName.PHONE,
              u,
            ),
            isChecked: u,
          },
        },
        d = ["event_id"],
        m = ["ph", "em", "client_ip_address"],
        p = Ee(d, t),
        _ = ke(m, t);
      return (
        (n = {}),
        (n.MARKETER_ASSESSMENT_CONFIG_DEDUPLICATION = p.map(function (e) {
          return c[e];
        })),
        (n.MARKETER_ASSESSMENT_CONFIG_EMQ = _.map(function (e) {
          return c[e];
        })),
        n
      );
    }
    function Te(e, t) {
      t(
        e === "pending"
          ? r("ConversionsAPIEmailStatus").PENDING
          : e === "invalid_email"
            ? r("ConversionsAPIEmailStatus").INVALID_EMAIL
            : e === "admin"
              ? r("ConversionsAPIEmailStatus").ADMIN
              : e === "employee"
                ? r("ConversionsAPIEmailStatus").EMPLOYEE
                : e === "developer"
                  ? r("ConversionsAPIEmailStatus").DEVELOPER
                  : r("ConversionsAPIEmailStatus").NEW_USER,
      );
    }
    function De(e, t, n) {
      r("observeRuntimeType")(
        e,
        "ConversionsAPIMarketerOnboardingFlowAssets.updateBusinessPermission.formFields",
      );
      var a = o("UserAPIConverter.brands").getDAOParamsForCreate(e);
      o("BusinessManagerGraphAPI.brands")
        .get(i.id)
        .object("business_user", e.id)
        .post(a)
        .then(t)
        .catch(n);
    }
    function xe(e) {
      if (e != null) {
        var t = function () {
            r("SignalsConversionsAPIAddedBusinessUserAction").dispatch(
              {
                invitedUserRequest: {
                  email: e.permission.email,
                  requestStatus: o("AppConstants.brands").USER_REQUEST_ACTION
                    .CREATE_SUCCESS,
                  roleRequestID: null,
                },
              },
              {
                line: "1522",
                module: "ConversionsAPIMarketerOnboardingFlowAssets.js",
                moduleID: i.id,
              },
            );
          },
          n = function () {
            r("SignalsConversionsAPIAddedBusinessUserAction").dispatch(
              {
                invitedUserRequest: {
                  email: e.permission.email,
                  requestStatus: o("AppConstants.brands").USER_REQUEST_ACTION
                    .CREATE_ERROR,
                  roleRequestID: null,
                },
              },
              {
                line: "1531",
                module: "ConversionsAPIMarketerOnboardingFlowAssets.js",
                moduleID: i.id,
              },
            );
          };
        De(
          {
            developerRole: r("BusinessRole").DEVELOPER,
            email: e.permission.email,
            financeRole: e.permission.financeRole,
            id: e.userID,
            ipRole: e.permission.ipRole,
            partnerCenterAdminRole: e.permission.partnerCenterAdminRole,
            partnerCenterAnalystRole: e.permission.partnerCenterAnalystRole,
            partnerCenterEducationRole: e.permission.partnerCenterEducationRole,
            partnerCenterMarketingRole: e.permission.partnerCenterMarketingRole,
            partnerCenterOperationsRole:
              e.permission.partnerCenterOperationsRole,
            role: e.permission.role,
            status: e.permission.status,
          },
          t,
          n,
        );
      }
    }
    function $e(e, t, n) {
      e != null &&
        r("promiseDone")(
          o("BusinessManagerGraphAPI.brands")
            .get(i.id)
            .object("user", e)
            .edge("assigned_ads_pixels")
            .get({ fields: ["id", "permitted_tasks"] }),
          function (e) {
            var r = e.data.find(function (e) {
              return e.id === t;
            });
            n(r.permitted_tasks);
          },
        );
    }
    function Pe(e, t) {
      var n = {};
      return (
        e != null &&
          e
            .valueSeq()
            .toArray()
            .map(function (e) {
              var r = Ae(
                e.eventName,
                e == null ? void 0 : e.customDataParameters,
                t,
              );
              n[e.eventName] = {
                customDataParameters: r,
                eventID: e.eventID,
                eventName: e.eventName,
                eventSourceURL: e.eventSourceURL,
                optOut: e.optOut,
                userDataParameters: le(e.userDataParameters, t),
              };
            }),
        n
      );
    }
    var Ne = 300;
    function Me(e, t) {
      if (e.size <= Ne) return e;
      var n = new Set([].concat(te().keySeq().toArray(), t));
      return e.filter(function (e, t) {
        return n.has(t);
      });
    }
    function we(e, t) {
      var n = Ae(e, null, t);
      return {
        customDataParameters: n,
        eventID: 0,
        eventName: e,
        eventSourceURL: 0,
        optOut: 0,
        userDataParameters: le(null, t),
      };
    }
    function Ae(e, t, n) {
      var o = pe(n),
        a = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventUnusedMessagingCustomDataFieldConfig(),
        i = r(
          "S2SPayloadHelperServerEventFieldConfigs",
        ).getServerEventMessagingRequiredFieldConfig(),
        l = M.keySeq().map(function (e) {
          return e.toString();
        });
      n === D.APP
        ? ((o = _e()),
          (l = B.keySeq().map(function (e) {
            return e.toString();
          })))
        : n === D.OFFLINE &&
          ((o = ge()),
          (l = w.keySeq().map(function (e) {
            return e.toString();
          })));
      var s = {};
      if (
        (t != null &&
          t
            .entrySeq()
            .toArray()
            .map(function (e) {
              var t = e[0];
              l.includes(t) && (s[t.toString()] = !0);
            }),
        n === D.OFFLINE
          ? w
              .entrySeq()
              .toArray()
              .map(function (e) {
                var n = e[0],
                  r = o.get(n.toString());
                s[n.toString()] =
                  (t != null && t.has(n.toString())) ||
                  (r != null && !r.isOptional);
              })
          : M.entrySeq()
              .toArray()
              .map(function (e) {
                var n = e[0],
                  r = o.get(n.toString());
                s[n.toString()] =
                  (t != null && t.has(n.toString())) ||
                  (r != null && !r.isOptional);
              }),
        n === D.APP &&
          B.entrySeq()
            .toArray()
            .map(function (e) {
              var n = e[0],
                r = o.get(n.toString());
              s[n.toString()] =
                (t != null && t.has(n.toString())) ||
                (r != null && !r.isOptional);
            }),
        O.entrySeq()
          .toArray()
          .map(function (e) {
            var n = e[0];
            s[n.toString()] = t != null && t.has(n.toString());
          }),
        n === D.MESSAGING)
      ) {
        for (var u in a) u in s && delete s[u];
        for (var c in i) s[c] = !0;
      }
      return (e === "Purchase" && ((s.currency = !0), (s.value = !0)), s);
    }
    ((l.ConversionsAPIMarketerOnboardingStepNameEnum = T),
      (l.ConversionsAPIOnboardingActionSourceEnum = D),
      (l.SAVE_SUCCESSFUL = x),
      (l.CAPISetupFlowLoggingStrings = $),
      (l.ConversionsAPIMessagingRequiredCustomerInfoParametersIDMap = K),
      (l.PixelStandardEventUserDataInfoForUserDataParamMap = Q),
      (l.PixelStandardEventUserDataInfoForUserDataParamMapV2 = X),
      (l.DEFAULT_EVENT_ICON = o(
        "meta-brand-tag-star-outline-16",
      ).metaBrandTagStarTagStarOutline16),
      (l.CATALOG_ICON_FILLED = o(
        "meta-brand-shopping-bag-filled-16",
      ).metaBrandShoppingBagFilled16),
      (l.MEET_BEST_PRACTICES_ICON = Y),
      (l.NOT_MEET_BEST_PRACTICES_ICON = J),
      (l.getUserDataParameter = Z),
      (l.getEventCategories = ee),
      (l.getEventIconInfo = te),
      (l.getDefaultEventParametersInfo = ne),
      (l.getExistingEventParameterConfig = re),
      (l.getSingleEventParameterConfig = oe),
      (l.getUserDataParametersFromUserDataParameterSelectionMap = se),
      (l.getEventParametersInfoForEventName = ue),
      (l.getCustomerInfoParametersConfig = me),
      (l.getServerEventParametersConfig = pe),
      (l.getServerEventAppParametersConfig = _e),
      (l.getServerEventMessagingParametersConfig = fe),
      (l.getServerEventOfflineParametersConfig = ge),
      (l.getServerEventCustomParametersConfig = be),
      (l.isInExistingSetup = ve),
      (l.getOrderedEventsList = Se),
      (l.getOrderedCustomerInfoParameters = Le),
      (l.getBestPracticesElements = Ie),
      (l.setEmailUserStatusBasedOnBusinessRole = Te),
      (l.updateExistingBusinessUserToDeveloperRole = xe),
      (l.loadPixelTasksForUserID = $e),
      (l.getServerEventParameterConfig = Pe),
      (l.MAX_EVENTS_PER_EVENT_CONFIG_SAVE = Ne),
      (l.getSelectableServerSetup = Me),
      (l.getDefaultEventParameters = we));
  },
  98,
);
