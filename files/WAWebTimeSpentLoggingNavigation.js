__d(
  "WAWebTimeSpentLoggingNavigation",
  [
    "InsecureRandom",
    "WALogger",
    "WAShiftTimer",
    "WAWebABProps",
    "WAWebCanonicalUtils",
    "WAWebTimeSpentLoggingSession",
    "WAWebTsNavigationWamEvent",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsStore",
    "WAWebWamEnumTsSurface",
    "react",
    "useWAWebStableCallback",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = (m || (m = o("react"))).useEffect,
      _ = {
        unknown: o("WAWebWamEnumTsSurface").TS_SURFACE.UNKNOWN,
        "chat-list": o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_LIST,
        chat: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
        "community-tab": o("WAWebWamEnumTsSurface").TS_SURFACE.COMMUNITY_TAB,
        "community-info": o("WAWebWamEnumTsSurface").TS_SURFACE.COMMUNITY_HOME,
        "community-navigation": o("WAWebWamEnumTsSurface").TS_SURFACE
          .COMMUNITY_NAVIGATION,
        "community-subgroup-switcher": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SUBGROUP_SWITCHER,
        "group-info-drawer": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHAT_INFO_PAGE,
        "contact-info-drawer": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHAT_INFO_PAGE,
        "new-chat": o("WAWebWamEnumTsSurface").TS_SURFACE.NEW_CHAT,
        "new-community-info-drawer": o("WAWebWamEnumTsSurface").TS_SURFACE
          .COMMUNITY_COMPOSER,
        "media-viewer": o("WAWebWamEnumTsSurface").TS_SURFACE.MEDIA_VIEWER,
        "media-drawer": o("WAWebWamEnumTsSurface").TS_SURFACE.ALL_MEDIA,
        camera: o("WAWebWamEnumTsSurface").TS_SURFACE.CAMERA,
        "youtube-player": o("WAWebWamEnumTsSurface").TS_SURFACE
          .STREAMING_MEDIA_VIEWER,
        "settings-drawer": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SETTINGS_HOME_TAB,
        background: o("WAWebWamEnumTsSurface").TS_SURFACE.BACKGROUND,
        "tools-tab": o("WAWebWamEnumTsSurface").TS_SURFACE.TOOLS_TAB,
        "archived-chats-drawer": o("WAWebWamEnumTsSurface").TS_SURFACE
          .ARCHIVED_MESSAGES_TAB,
        "starred-messages-drawer": o("WAWebWamEnumTsSurface").TS_SURFACE
          .STARRED_MESSAGES_TAB,
        "forward-selection-modal": o("WAWebWamEnumTsSurface").TS_SURFACE
          .FORWARD_SELECTION_SCREEN,
        "profile-picture-preview": o("WAWebWamEnumTsSurface").TS_SURFACE
          .PROFILE_PICTURE_PREVIEW,
        "self-profile": o("WAWebWamEnumTsSurface").TS_SURFACE.SELF_PROFILE,
        status: o("WAWebWamEnumTsSurface").TS_SURFACE.STATUS_HOME_TAB,
        "status-view": o("WAWebWamEnumTsSurface").TS_SURFACE.STATUS_VIEW,
        "status-composer-text": o("WAWebWamEnumTsSurface").TS_SURFACE
          .STATUS_COMPOSER_TEXT,
        "status-composer-media": o("WAWebWamEnumTsSurface").TS_SURFACE
          .STATUS_COMPOSER,
        "status-viewer-list": o("WAWebWamEnumTsSurface").TS_SURFACE
          .STATUS_VIEWER_SHEET,
        "status-audience-selector": o("WAWebWamEnumTsSurface").TS_SURFACE
          .STATUS_AUDIENCE_SELECTOR,
        "instant-playback": o("WAWebWamEnumTsSurface").TS_SURFACE
          .INSTANT_PLAYBACK,
        "channel-updates-home": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_UPDATES_HOME,
        "channel-updates-home-search": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_UPDATES_HOME_SEARCH,
        "channel-thread": o("WAWebWamEnumTsSurface").TS_SURFACE.CHANNEL_THREAD,
        "channel-directory-home": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_DIRECTORY,
        "channel-directory-search": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_DIRECTORY_SEARCH,
        "channel-directory-categories-home": o("WAWebWamEnumTsSurface")
          .TS_SURFACE.CHANNEL_DIRECTORY_CATEGORIES,
        "channel-directory-categories-search": o("WAWebWamEnumTsSurface")
          .TS_SURFACE.CHANNEL_DIRECTORY_CATEGORIES_SEARCH,
        "channel-profile": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_PROFILE,
        "channel-link": o("WAWebWamEnumTsSurface").TS_SURFACE.CHANNEL_LINK,
        "channel-forward": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_FORWARD,
        "channel-producer-media-editor": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_PRODUCER_MEDIA_EDITOR,
        "channel-edit-page": o("WAWebWamEnumTsSurface").TS_SURFACE.CHANNEL_EDIT,
        "channel-create-page": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_CREATE,
        "channel-delete-page": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_DELETE,
        "channel-insights-reach": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_PRODUCER_INSIGHTS_REACH,
        "channel-insights-growth": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_PRODUCER_INSIGHTS_GROWTH,
        "channel-insights-followers": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_PRODUCER_INSIGHTS_FOLLOWERS,
        "channel-message-insights": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_MESSAGE_INSIGHTS,
        "channel-notifications-settings": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_NOTIFICATIONS_SETTINGS,
        "channel-settings": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_SETTINGS,
        "channel-admin-profile-viewer": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_ADMIN_PROFILE_VIEWER,
        "channel-response-viewer": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CHANNEL_RESPONSE_VIEWER,
        "create-event": o("WAWebWamEnumTsSurface").TS_SURFACE.CREATE_EVENT,
        "event-info": o("WAWebWamEnumTsSurface").TS_SURFACE.EVENT_PAGE,
        "events-in-group": o("WAWebWamEnumTsSurface").TS_SURFACE
          .EVENTS_IN_GROUP,
        "list-management": o("WAWebWamEnumTsSurface").TS_SURFACE
          .LIST_MANAGEMENT,
        "smb-business-profile": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_BUSINESS_PROFILE_EDIT,
        "smb-business-profile-edit-business-hours-detail": o(
          "WAWebWamEnumTsSurface",
        ).TS_SURFACE.SMB_BUSINESS_PROFILE_EDIT_BUSINESS_HOURS_DETAIL,
        "smb-business-profile-edit-categories": o("WAWebWamEnumTsSurface")
          .TS_SURFACE.SMB_BUSINESS_PROFILE_EDIT_CATEGORIES,
        "smb-quick-reply-list": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_QUICK_REPLY_LIST,
        "smb-quick-reply-edit": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_QUICK_REPLY_EDIT,
        "smb-quick-reply-add": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_QUICK_REPLY_ADD,
        "smb-labels-list": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_LABELS_LIST,
        "smb-labels-detail": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_LABEL_DETAIL,
        "smb-labels-edit": o("WAWebWamEnumTsSurface").TS_SURFACE.SMB_LABEL_EDIT,
        "smb-lists-manage": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_LISTS_MANAGE,
        "smb-lists-create": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_LISTS_CREATE,
        "smb-lists-picker": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_LISTS_PICKER,
        "contact-creation": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CONTACT_CREATION,
        "new-group-contact-creation": o("WAWebWamEnumTsSurface").TS_SURFACE
          .NEW_GROUP_CONTACT_CREATION,
        "group-member-add-group-creation": o("WAWebWamEnumTsSurface").TS_SURFACE
          .GROUP_MEMBER_ADD_GROUP_CREATION,
        "group-member-add-existing-group": o("WAWebWamEnumTsSurface").TS_SURFACE
          .GROUP_MEMBER_ADD_EXISTING_GROUP,
        "group-creation": o("WAWebWamEnumTsSurface").TS_SURFACE.GROUP_CREATION,
        "group-qr-code": o("WAWebWamEnumTsSurface").TS_SURFACE.GROUP_QR_CODE,
        "community-qr-code": o("WAWebWamEnumTsSurface").TS_SURFACE
          .COMMUNITY_QR_CODE,
        "bug-reporting-composer-media": o("WAWebWamEnumTsSurface").TS_SURFACE
          .BUG_REPORTING_COMPOSER_MEDIA,
        "smb-catalog": o("WAWebWamEnumTsSurface").TS_SURFACE.SMB_CATALOG,
        "smb-catalog-share-link": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_CATALOG_SHARE_LINK,
        "smb-catalog-share-product-link": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_CATALOG_SHARE_PRODUCT_LINK,
        "smb-catalog-settings": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_CATALOG_SETTINGS,
        "smb-catalog-product": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_CATALOG_PRODUCT,
        "smb-catalog-new-collection": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_CATALOG_NEW_COLLECTION,
        "smb-catalog-edit-collection": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_CATALOG_EDIT_COLLECTION,
        "smb-catalog-edit-product": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_CATALOG_EDIT_PRODUCT,
        "smb-catalog-create-product": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_CATALOG_CREATE_PRODUCT,
        "smb-catalog-collection-products": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_CATALOG_COLLECTION_PRODUCTS,
        "catalog-cart": o("WAWebWamEnumTsSurface").TS_SURFACE.CATALOG_CART,
        "catalog-item": o("WAWebWamEnumTsSurface").TS_SURFACE.CATALOG_ITEM,
        "catalog-home": o("WAWebWamEnumTsSurface").TS_SURFACE.CATALOG_HOME,
        "catalog-collection": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CATALOG_COLLECTION,
        "smb-orders-hub": o("WAWebWamEnumTsSurface").TS_SURFACE.SMB_ORDERS_HUB,
        "smb-order-details": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_ORDER_DETAILS,
        "smb-sent-cart-details": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_SENT_CART_DETAILS,
        "smb-label-edit-color": o("WAWebWamEnumTsSurface").TS_SURFACE
          .SMB_LABEL_EDIT_COLOR,
        "bb-imported-contact-wizard": o("WAWebWamEnumTsSurface").TS_SURFACE
          .BUSINESS_BROADCAST_IMPORTED_CONTACT_WIZARD,
        "bb-edit-contact": o("WAWebWamEnumTsSurface").TS_SURFACE
          .BUSINESS_BROADCAST_EDIT_CONTACT,
        "ad-creation-flow-media-composer": o("WAWebWamEnumTsSurface").TS_SURFACE
          .MEDIA_COMPOSER,
        search: o("WAWebWamEnumTsSurface").TS_SURFACE.SEARCH,
        "message-edit": o("WAWebWamEnumTsSurface").TS_SURFACE.MESSAGE_EDIT,
        "group-msg-info": o("WAWebWamEnumTsSurface").TS_SURFACE
          .GROUP_MESSAGE_INFO,
        "contact-msg-info": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CONTACT_MESSAGE_INFO,
        "polls-details": o("WAWebWamEnumTsSurface").TS_SURFACE.POLL_DETAILS,
        "contact-viewer": o("WAWebWamEnumTsSurface").TS_SURFACE.CONTACT_VIEWER,
        "delete-message": o("WAWebWamEnumTsSurface").TS_SURFACE.DELETE_MESSAGE,
        "pin-message-replacement": o("WAWebWamEnumTsSurface").TS_SURFACE
          .PIN_MESSAGE_REPLACEMENT_DIALOG,
        "pin-message-expiration": o("WAWebWamEnumTsSurface").TS_SURFACE
          .PIN_MESSAGE_EXPIRATION_DIALOG,
        "guide-popup": o("WAWebWamEnumTsSurface").TS_SURFACE.GUIDE_POPUP,
        "clear-chat": o("WAWebWamEnumTsSurface").TS_SURFACE.CLEAR_CHAT,
        "delete-chat": o("WAWebWamEnumTsSurface").TS_SURFACE.DELETE_CHAT,
        "block-business": o("WAWebWamEnumTsSurface").TS_SURFACE.BLOCK_BUSINESS,
        "block-contact": o("WAWebWamEnumTsSurface").TS_SURFACE.BLOCK_CONTACT,
        report: o("WAWebWamEnumTsSurface").TS_SURFACE.REPORT,
        "about-whatsapp-business": o("WAWebWamEnumTsSurface").TS_SURFACE
          .ABOUT_WHATSAPP_BUSINESS,
        "send-contacts": o("WAWebWamEnumTsSurface").TS_SURFACE.SEND_CONTACTS,
        "connectors-hatch": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CONNECTORS_HATCH,
        "connector-detail-hatch": o("WAWebWamEnumTsSurface").TS_SURFACE
          .CONNECTOR_DETAIL_HATCH,
      },
      f,
      g = [];
    function h(e) {
      var t = r("useWAWebStableCallback")(function () {
        if (e != null) {
          var t = y(e);
          return function () {
            return C(t);
          };
        }
      });
      p(
        function () {
          return t();
        },
        [t],
      );
    }
    function y(e) {
      var t,
        n = Math.floor(r("InsecureRandom").random() * Number.MAX_SAFE_INTEGER),
        o = babelHelpers.extends({}, e, { id: n }),
        a =
          (t = g[g.length - 1]) != null ? t : { surface: "background", id: -1 },
        i = re();
      return (g.push(o), D(a, i), n);
    }
    function C(t) {
      var n = g.findIndex(function (e) {
        return e.id === t;
      });
      if (n === -1) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[ts-nav] cleanup id ",
              " not visible",
            ])),
          t,
        );
        return;
      }
      var r = g[n],
        a = re();
      (g.splice(n, 1), D(r, a));
    }
    var b = [],
      v = new (o("WAShiftTimer").ShiftTimer)(function () {
        if (b.length === 0) {
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[time-spent][nav] flushing empty queue!",
              ])),
          );
          return;
        }
        var e = S(b),
          t;
        for (var n of b) {
          if (t == null) {
            t = n;
            continue;
          }
          (t.destId === n.sourceId
            ? ((n.event.navigationSource = t.event.navigationSource),
              (n.event.relativeTimestampMs = t.event.relativeTimestampMs),
              (n.sourceSurface = t.sourceSurface),
              (n.snapshot = babelHelpers.extends({}, n.snapshot, {
                realSource: t.snapshot.realSource,
                realSourceId: t.snapshot.realSourceId,
                firstSequence: t.snapshot.firstSequence,
                firstNavigatedAtPerfMs: t.snapshot.firstNavigatedAtPerfMs,
              })))
            : (t.event.commit(), e(t)),
            (t = n));
        }
        (t != null && (t.event.commit(), e(t)), (b = []));
      });
    function S(e) {
      return E(e) ? (k(e), L) : R;
    }
    function R(e) {
      J(K, e);
    }
    function L() {}
    function E(e) {
      for (var t = 1; t < e.length; t++)
        if (e[t - 1].destId === e[t].sourceId && !T(e[t - 1], e[t])) return !0;
      return !1;
    }
    function k(e) {
      for (var t = e[0], n = 1; n <= e.length; n++) {
        var r = e[n - 1],
          o = e[n];
        (o != null && r.destId === o.sourceId && T(r, o)) ||
          (J(K, t === r ? r : I(t, r)), (t = o));
      }
    }
    function I(e, t) {
      return babelHelpers.extends({}, t, {
        sourceSurface: e.sourceSurface,
        snapshot: babelHelpers.extends({}, t.snapshot, {
          realSource: e.snapshot.realSource,
          realSourceId: e.snapshot.realSourceId,
          firstSequence: e.snapshot.firstSequence,
          firstNavigatedAtPerfMs: e.snapshot.firstNavigatedAtPerfMs,
        }),
      });
    }
    function T(e, t) {
      return (
        e.sourceSurface !== "background" &&
        e.destNavigationSurface !== "background" &&
        t.sourceSurface !== "background" &&
        t.destNavigationSurface !== "background" &&
        e.snapshot.unifiedSessionId === t.snapshot.unifiedSessionId
      );
    }
    function D(e, t) {
      var n,
        r,
        a,
        i,
        l,
        s,
        d,
        m,
        p,
        _,
        h = g[g.length - 1];
      if (
        (h == null &&
          (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[time-spent][nav] missing destination for navigation from ",
                "",
              ])),
            e.surface,
          ),
          (h = { surface: "unknown", id: -1 })),
        h.id !== ((n = f) == null ? void 0 : n.id))
      ) {
        var y = o("WAWebTimeSpentLoggingSession").getOrInitTimeSpentSession();
        U();
        var C = $(e, y.id),
          S = P(h, y.id);
        if (
          !(
            C === o("WAWebWamEnumTsSurface").TS_SURFACE.UNKNOWN &&
            S === o("WAWebWamEnumTsSurface").TS_SURFACE.UNKNOWN
          )
        ) {
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[tsNavigation] navigation from ",
                " to ",
                " with viewName ",
                "",
              ])),
            e.surface,
            h.surface,
            h.viewName,
          );
          var R = new (o("WAWebTsNavigationWamEvent").TsNavigationWamEvent)({
              tsSessionId: y.id,
              relativeTimestampMs: y.relativeTimestampMs,
              navigationSource: C,
              navigationDestination: S,
              navigationDestinationProductArea:
                (r = h.extras) == null
                  ? void 0
                  : r.navigationDestinationProductArea,
              groupSize: (a = h.extras) == null ? void 0 : a.groupSize,
              typeOfGroup: (i = h.extras) == null ? void 0 : i.typeOfGroup,
              threadType: (l = h.extras) == null ? void 0 : l.threadType,
              cid:
                (s = h.extras) == null || (s = s.channelWid) == null
                  ? void 0
                  : s.user,
              isCanonicalEntPresent: o(
                "WAWebCanonicalUtils",
              ).isCanonicalPresent(),
            }),
            L = (d = h.viewName) != null ? d : "";
          (L != null && (R.navigationDestinationViewName = L),
            y.tsTimestampMs != null && (R.tsTimestampMs = y.tsTimestampMs),
            y.unifiedSessionId != null &&
              (R.unifiedSessionId = y.unifiedSessionId));
          var E = z(
              t,
              re(),
              (m = h.extras) == null ? void 0 : m.channelWid,
              y.unifiedSessionId,
            ),
            k = {
              sourceId: e.id,
              destId: h.id,
              sourceSurface: (p = e.viewName) != null ? p : e.surface,
              destSurface: (_ = h.viewName) != null ? _ : h.surface,
              destNavigationSurface: h.surface,
              snapshot: E,
              event: R,
            };
          (b.push(k),
            v.onOrBefore(100),
            (f = h),
            (x = { entry: h, tsSurface: S }),
            J(Q, k));
        }
      }
    }
    var x = null;
    function $(e, t) {
      var n = x;
      return n != null && n.entry === e ? n.tsSurface : P(e, t);
    }
    function P(e, t) {
      var n,
        r = e.surface;
      return (n = N(r, M(e, t))) != null ? n : _[r];
    }
    function N(e, t) {
      return (function (e) {
        return Array.isArray(e) &&
          e.length === 2 &&
          e[0] === "chat" &&
          e[1] === "muse-chat"
          ? o("WAWebWamEnumTsSurface").TS_SURFACE.MUSE_CHAT
          : Array.isArray(e) &&
              e.length === 2 &&
              e[0] === "contact-info-drawer" &&
              e[1] === "muse-chat-info"
            ? o("WAWebWamEnumTsSurface").TS_SURFACE.MUSE_CHAT_INFO
            : Array.isArray(e) &&
                e.length === 2 &&
                e[0] === "unknown" &&
                e[1] === "muse-artifact-viewer"
              ? o("WAWebWamEnumTsSurface").TS_SURFACE.MUSE_ARTIFACT_VIEWER
              : null;
      })([e, t]);
    }
    function M(e, t) {
      var n = e.uniqueSurface;
      return n != null && A(t) ? n : null;
    }
    var w = null;
    function A(e) {
      var t = w;
      if (t != null && t.tsSessionId === e) return t.enabled;
      var n = o("WAWebABProps").getABPropConfigValue(
        "muse_ts_unique_surfaces_enabled",
        { suppressExposure: !0 },
      );
      return ((w = { tsSessionId: e, enabled: n }), n);
    }
    function F(e, t) {
      var n;
      return $(e, t) === _[e.surface]
        ? null
        : (n = e.uniqueSurface) != null
          ? n
          : null;
    }
    var O = null;
    function B() {
      O = y({ surface: "background" });
    }
    function W() {
      var e = "unknown";
      return (g.length > 0 && (e = g[g.length - 1].surface), e);
    }
    function q() {
      var e,
        t,
        n = o("WAWebTimeSpentLoggingSession").getOrInitTimeSpentSession(),
        a = g[g.length - 1],
        i = W();
      r("WAWebUserPrefsStore").set(
        o("WAWebUserPrefsKeys").KEYS.TIME_SPENT_PENDING_BACKGROUND_NAVIGATION,
        {
          id: n.id,
          relativeTimestampMs: n.relativeTimestampMs,
          source: i,
          uniqueSource: a == null ? null : F(a, n.id),
          tsTimestampMs: (e = n.tsTimestampMs) != null ? e : null,
          unifiedSessionId: (t = n.unifiedSessionId) != null ? t : null,
        },
      );
    }
    function U() {
      var e,
        t = r("WAWebUserPrefsStore").get(
          o("WAWebUserPrefsKeys").KEYS.TIME_SPENT_PENDING_BACKGROUND_NAVIGATION,
        );
      if (!(t == null || typeof t != "object")) {
        var n = t.id,
          a = t.relativeTimestampMs,
          i = t.source;
        if (
          !(
            typeof n != "number" ||
            typeof a != "number" ||
            typeof i != "string"
          ) &&
          _[i] != null
        ) {
          var l = _[i],
            s = new (o("WAWebTsNavigationWamEvent").TsNavigationWamEvent)({
              tsSessionId: n,
              relativeTimestampMs: a,
              navigationSource: (e = N(i, t.uniqueSource)) != null ? e : l,
              navigationDestination: _.background,
              isCanonicalEntPresent: o(
                "WAWebCanonicalUtils",
              ).isCanonicalPresent(),
            });
          (typeof t.tsTimestampMs == "number" &&
            (s.tsTimestampMs = t.tsTimestampMs),
            typeof t.unifiedSessionId == "string" &&
              (s.unifiedSessionId = t.unifiedSessionId),
            s.commit(),
            r("WAWebUserPrefsStore").set(
              o("WAWebUserPrefsKeys").KEYS
                .TIME_SPENT_PENDING_BACKGROUND_NAVIGATION,
              null,
            ));
        }
      }
    }
    function V() {
      O != null && C(O);
    }
    var H = 0;
    function G() {
      return H;
    }
    function z(e, t, n, r) {
      var o,
        a,
        i = ++H,
        l = self.performance.now();
      return {
        navigatedAtMs: Date.now(),
        navigatedAtPerfMs: l,
        realSource: j(e),
        realSourceId: (o = e == null ? void 0 : e.id) != null ? o : -1,
        realDestination: j(t),
        realDestinationId: (a = t == null ? void 0 : t.id) != null ? a : -1,
        destinationChannelWid: n,
        unifiedSessionId: r,
        sequence: i,
        firstSequence: i,
        firstNavigatedAtPerfMs: l,
      };
    }
    function j(e) {
      var t;
      return e == null ? "unknown" : (t = e.viewName) != null ? t : e.surface;
    }
    var K = new Set(),
      Q = new Set();
    function X(e) {
      return (
        K.add(e),
        function () {
          K.delete(e);
        }
      );
    }
    function Y(e) {
      return (
        Q.add(e),
        function () {
          Q.delete(e);
        }
      );
    }
    function J(e, t) {
      for (var n of e)
        try {
          n(
            t.sourceSurface,
            t.destSurface,
            t.destNavigationSurface,
            t.snapshot,
          );
        } catch (e) {
          o("WALogger").ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[time-spent][nav] Navigation listener threw: ",
                "",
              ])),
            e,
          );
        }
    }
    function Z() {
      var e = re();
      return e == null ? null : { name: j(e), surface: e.surface };
    }
    function ee() {
      var e = re();
      return e == null ? null : j(e);
    }
    function te() {
      var e;
      return (e = re()) == null ? void 0 : e.id;
    }
    function ne(e) {
      return g.some(function (t) {
        return t.id === e;
      });
    }
    function re() {
      for (var e = g.length - 1; e >= 0; e--)
        if (g[e].surface !== "background") return g[e];
      return null;
    }
    ((l.useTsNavigation = h),
      (l.tsNavigationEnter = y),
      (l.tsNavigationExit = C),
      (l.logTsBackgroundNavigation = B),
      (l.setPendingBackgroundNavigation = q),
      (l.logTsForegroundNavigation = V),
      (l.getLastNavigationSequence = G),
      (l.addNavigationListener = X),
      (l.addNavigationEnqueueListener = Y),
      (l.getTopVisibleSurfaceName = Z),
      (l.getTopVisibleSurfaceViewName = ee),
      (l.getTopVisibleSurfaceId = te),
      (l.isVisibleSurface = ne));
  },
  98,
);
