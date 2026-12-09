__d(
  "WAWebHatchFirstPartyConnectors",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = Object.freeze({
        facebook: {
          avatarField: "profile_pic_url",
          idField: "fb_user_id",
          nameField: "name",
          wireValue: "facebook",
        },
        instagram: {
          avatarField: "profile_picture_url",
          idField: "user_fbid",
          nameField: "username",
          wireValue: "instagram",
        },
        instagram_messages: {
          avatarField: "profile_picture_url",
          idField: "user_fbid",
          nameField: "username",
          wireValue: "instagram_messages",
        },
        threads: {
          avatarField: "profile_pic_url",
          idField: "id",
          nameField: "username",
          wireValue: "threads",
        },
        threads_messages: {
          avatarField: "profile_pic_url",
          idField: "id",
          nameField: "username",
          wireValue: "threads_messages",
        },
        meta_business: {
          avatarField: "profile_picture_url",
          idField: "id",
          nameField: "label",
          wireValue: "meta_business",
        },
      }),
      l = new Map([
        [
          "facebook",
          h("facebook", "facebook", { isAccountsCenterManaged: !0 }),
        ],
        [
          "facebook_cli",
          h("facebook_cli", "facebook", { isAccountsCenterManaged: !0 }),
        ],
        [
          "instagram",
          h("instagram", "instagram", { isAccountsCenterManaged: !0 }),
        ],
        [
          "instagram_messages",
          h("instagram_messages", "instagram_messages", {
            canManageAccountSelection: !0,
            requiresAccountSelection: !0,
          }),
        ],
        [
          "meta_business",
          h("meta_business", "meta_business", { listsAccountsOnConsent: !0 }),
        ],
        ["threads", h("threads", "threads", { isAccountsCenterManaged: !0 })],
        [
          "threads_messages",
          h("threads_messages", "threads_messages", {
            canManageAccountSelection: !0,
            requiresAccountSelection: !0,
          }),
        ],
      ]),
      s = {
        facebook_cli: "facebook",
        messenger_read: "messenger",
        stripe_link: "stripe-link",
        whatsapp_companion: "whatsapp",
      },
      u = new Set(p().concat(Object.keys(s), Object.values(s))),
      c = "https://accountscenter.meta.com/",
      d = Object.freeze({
        facebook: "HATCH_ACCOUNT_LINK_FB_UPSELL",
        instagram: "HATCH_ACCOUNT_LINK_IG_UPSELL",
        instagram_messages: "HATCH_ACCOUNT_LINK_IG_UPSELL",
        meta_business: "HATCH_ACCOUNT_LINK_FB_UPSELL",
        threads: "HATCH_ACCOUNT_LINK_TH_UPSELL",
        threads_messages: "HATCH_ACCOUNT_LINK_TH_UPSELL",
      });
    function m(e) {
      var t;
      return (t = l.get(e)) != null ? t : null;
    }
    function p() {
      return Array.from(l.keys());
    }
    function _(e) {
      return m(e) != null;
    }
    function f(t) {
      return e[t];
    }
    function g(e) {
      return c + "add_accounts?flow=" + d[e];
    }
    function h(e, t, n) {
      return babelHelpers.extends(
        {
          app: t,
          canManageAccountSelection: !1,
          connectorId: e,
          isAccountsCenterManaged: !1,
          listsAccountsOnConsent: !1,
          requiresAccountSelection: !1,
        },
        n,
      );
    }
    ((i.HATCH_LEGACY_CONNECTOR_IDS = s),
      (i.HATCH_PATHFINDER_KEPT_CONNECTOR_IDS = u),
      (i.HATCH_ACCOUNTS_CENTER_HOME_URL = c),
      (i.getHatchFirstPartyConnector = m),
      (i.getHatchFirstPartyConnectorIds = p),
      (i.isHatchFirstPartyConnector = _),
      (i.getHatchFoaAppConfig = f),
      (i.getHatchAccountsCenterUrl = g));
  },
  66,
);
