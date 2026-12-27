__d(
  "SignalsPixelDataManager",
  [
    "AdsGraphAPI",
    "AdsPixelPermissibleAdAccountBlockedConfig.experimental",
    "GraphAPIFieldUtils",
    "GraphAPIPaging",
    "SignalsBusinessGraphAPIFields",
    "SignalsPixelGraphAPIFields",
    "SignalsPixelIDListGraphAPIFields",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [
        r("SignalsBusinessGraphAPIFields").ID,
        r("SignalsBusinessGraphAPIFields").NAME,
        r("SignalsBusinessGraphAPIFields").PICTURE,
      ],
      u = ["account_id", "name"],
      c = [
        (e = r("SignalsPixelGraphAPIFields")).AUTOMATIC_MATCHING_FIELDS,
        e.CREATION_TIME,
        e.CREATOR,
        e.DATA_USE_SETTING,
        e.ENABLE_AUTOMATIC_COLLECTION_OF_ORDER_DATA,
        e.ENABLE_AUTOMATIC_EVENTS,
        e.ENABLE_AUTOMATIC_MATCHING,
        e.ENABLE_REAL_TIME_EVENT_LOG,
        e.FIRST_PARTY_COOKIE_STATUS,
        e.HAS_OFA_REDACTED_KEYS,
        e.HAS_SENT_PII,
        e.ID,
        e.IS_UNAVAILABLE,
        e.IS_CRM,
        e.LAST_FIRED_TIME,
        e.NAME,
        e.SERVER_EVENTS_PERMITTED_BUSINESS,
        e.SERVER_LAST_FIRED_TIME,
        o("GraphAPIFieldUtils").getFieldWithSubfields(e.OWNER_AD_ACCOUNT, u),
        o("GraphAPIFieldUtils").getFieldWithSubfields(e.OWNER_BUSINESS, s),
        e.SHOW_AUTOMATIC_EVENTS,
      ];
    function d(e) {
      return e != null
        ? { id: e.id, name: e.name, pictureURL: e.picture.data.url }
        : null;
    }
    function m(e) {
      return e != null ? { accountID: e.account_id, name: e.name } : null;
    }
    function p(e, t) {
      var n = e.automatic_matching_fields,
        r = e.creation_time,
        o = e.creator,
        a = e.data_use_setting,
        i = e.enable_automatic_collection_of_order_data,
        l = e.enable_automatic_events,
        s = e.enable_automatic_matching,
        u = e.enable_real_time_event_log,
        c = e.first_party_cookie_status,
        p = e.has_ofa_redacted_keys,
        _ = e.has_sent_pii,
        f = e.id,
        g = e.is_crm,
        h = e.is_unavailable,
        y = e.last_fired_time,
        C = e.name,
        b = e.owner_ad_account,
        v = e.owner_business,
        S = e.permissible_ad_accounts,
        R = e.server_events_business,
        L = e.server_last_fired_time,
        E = e.shared_agencies,
        k = e.show_automatic_events,
        I =
          t != null
            ? t.map(function (e) {
                return { accountID: e.account_id, name: e.name };
              })
            : null,
        T = m(b),
        D =
          S != null
            ? S.map(function (e) {
                return { accountID: e.account_id, name: e.name };
              })
            : [],
        x =
          E != null
            ? E.map(function (e) {
                return {
                  id: e.id,
                  name: e.name,
                  pictureURL: e.picture.data.url,
                };
              })
            : null,
        $ =
          R != null
            ? R.map(function (e) {
                return e.id;
              })
            : [];
      return {
        automaticMatchingFields: n != null ? n : [],
        creationTime: r,
        creator: o,
        dataUseSetting: a,
        enableAutomaticCollectionOfOrderData: i,
        enableAutomaticEvents: l,
        enableAutomaticMatching: s,
        enableRealTimeEventLog: u,
        firstPartyCookieStatus: c,
        hasOFARedactedKeys: p,
        hasSentPII: _,
        id: f,
        isCRM: g,
        isUnavailable: h,
        lastFiredTime: y,
        name: C,
        ownerAdAccount: T,
        ownerBusiness: d(v),
        permissibleAdAccounts: D,
        serverEventsBusinessIDs: $,
        serverLastFiredTime: L,
        sharedAdAccounts: I,
        sharedAgencies: x,
        showAutomaticEvents: k,
      };
    }
    function _(e) {
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(e)
        .edge("adspixels")
        .get({
          fields: r("SignalsPixelIDListGraphAPIFields").PIXEL_INFO_LIST_FIELDS,
          limit: 300,
          sort_by: "LAST_FIRED_TIME",
        })
        .then(o("GraphAPIPaging").allPages())
        .then(function (e) {
          return r("immutable").List(
            e.data.map(function (e) {
              return {
                id: e.id,
                isUnavailable: e.is_unavailable,
                ownerAdAccount: m(e.owner_ad_account),
                ownerBusiness: d(e.owner_business),
              };
            }) || [],
          );
        });
    }
    function f(e) {
      return o("AdsGraphAPI")
        .get(i.id)
        .object("business", e)
        .edge("adspixels")
        .get({
          fields: r("SignalsPixelIDListGraphAPIFields").PIXEL_INFO_LIST_FIELDS,
          limit: 300,
          sort_by: "LAST_FIRED_TIME",
        })
        .then(o("GraphAPIPaging").allPages())
        .then(function (e) {
          return r("immutable").List(
            e.data.map(function (e) {
              return {
                id: e.id,
                isUnavailable: e.is_unavailable,
                ownerAdAccount: m(e.owner_ad_account),
                ownerBusiness: d(e.owner_business),
              };
            }) || [],
          );
        });
    }
    async function g(e) {
      var t = r("immutable").List(c),
        n = r(
          "AdsPixelPermissibleAdAccountBlockedConfig.experimental",
        ).blockedPixelIDs.includes(e.pixelID);
      n === !1 &&
        (t = t
          .push(
            o("GraphAPIFieldUtils").getFieldWithSubfields(
              r("SignalsPixelGraphAPIFields").PERMISSIBLE_AD_ACCOUNTS,
              u,
            ),
          )
          .push(
            o("GraphAPIFieldUtils").getFieldWithSubfields(
              r("SignalsPixelGraphAPIFields").SHARED_AGENCIES,
              s,
            ),
          ));
      var a = o("AdsGraphAPI")
          .get(i.id)
          .object("adspixel", e.pixelID)
          .batched()
          .get({ fields: t })
          .then(function (e) {
            return babelHelpers.extends({}, e, {
              server_events_business:
                e.server_events_permitted_business != null
                  ? e.server_events_permitted_business.data
                  : null,
              shared_agencies:
                e.shared_agencies != null ? e.shared_agencies.data : null,
            });
          }),
        l =
          e.businessID != null && n === !1
            ? o("AdsGraphAPI")
                .get(i.id)
                .object("adspixel", e.pixelID)
                .batched()
                .edge("shared_accounts")
                .get({ business: e.businessID, fields: ["account_id", "name"] })
                .then(function (e) {
                  return e != null ? e.data : null;
                })
            : Promise.resolve(null),
        d = await Promise.all([a, l]),
        m = d[0],
        _ = d[1];
      return p(m, _);
    }
    function h(e) {
      return o("AdsGraphAPI")
        .get(i.id)
        .object("adspixel", e)
        .edge("event_rules")
        .get({
          date_format: "U",
          fields: [
            "id",
            "event_type",
            "status",
            "creation_source",
            "creation_time",
            "creator",
            "condition_group",
            "rule_type",
          ],
        })
        .then(function (e) {
          var t = e.data;
          return r("immutable").List(t);
        })
        .catch(function () {
          return r("immutable").List([]);
        });
    }
    function y(e) {
      return o("AdsGraphAPI")
        .get(i.id)
        .object("adspixel", e)
        .edge("event_last_fired_time")
        .get({})
        .then(function (e) {
          return e.data;
        });
    }
    ((l.loadAdAccountPixelInfoList = _),
      (l.loadBusinessPixelInfoList = f),
      (l.loadPixelDetailsForSettings = g),
      (l.loadPixelEventRules = h),
      (l.loadPixelEventStatus = y));
  },
  98,
);
