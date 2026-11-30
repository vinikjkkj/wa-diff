__d(
  "AdsBrandedContentErrorCTAUtils",
  ["fbt", "AdsGraphAPI", "Promise", "URI", "XBizSuiteControllerRouteBuilder"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ "");
    function h() {
      var e = r("XBizSuiteControllerRouteBuilder").buildURL({
        rest: "settings/business_ad_partnerships",
        nav_ref: "ads_manager_permission_resolution_button",
      });
      (u || (u = r("URI"))).goURIOnNewWindow(e);
    }
    var y = function (r, a, l) {
      return function (t, s, u, c, d, m, p, _) {
        return new (e || (e = n("Promise")))(function (e, n) {
          o("AdsGraphAPI")
            .get(i.id)
            .adaccount(t)
            .edge("branded_content_actionable_errors")
            .post({
              error_code: r,
              adgroup_id: u.id,
              adgroup_fragment_id: s,
              is_delivery_issue: a,
              action_type: l,
              business_id: c,
              primary_ig_user_id: d,
              secondary_ig_user_id: m,
              primary_fb_page_id: p,
              secondary_fb_page_id: _,
            })
            .then(function (t) {
              e(t);
            })
            .catch(function (e) {
              n(e);
            });
        });
      };
    };
    ((l.NOTIFY_CTA = c),
      (l.GET_DEEPLINK_CTA = d),
      (l.COPY_DEEPLINK_CTA = m),
      (l.REQUEST_PARTNER_PERMISSION_CTA = p),
      (l.NOTIFY_TO_SWITCH_CTA = _),
      (l.REQUEST_PERMISSIONS_MBS_CTA = f),
      (l.SELECT_SECOND_IDENTITY_CTA = g),
      (l.openMBSAdPermissions = h),
      (l.getCTAOnClick = y));
  },
  226,
);
