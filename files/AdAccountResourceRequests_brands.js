__d(
  "AdAccountResourceRequests.brands",
  [
    "AnalyticsLogger.brands",
    "AppConstants.brands",
    "BusinessManagerGraphAPI.brands",
    "GraphAPI",
    "GraphAPIPaging",
    "GraphDAO.brands",
    "Promise",
    "createObjectBy",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [
        "id",
        "name",
        "account_id",
        "account_status",
        "business",
        "currency",
        "timezone_name",
        "end_advertiser",
        "end_advertiser_name",
        "users",
      ],
      u = [
        "id",
        "name",
        "account_id",
        "account_status",
        "business",
        "currency",
        "timezone_name",
        "end_advertiser",
        "end_advertiser_name",
        "access_status",
        "access_type",
        "permitted_roles",
      ],
      c = [
        "id",
        "name",
        "account_id",
        "account_status",
        "access_type",
        "access_status",
        "business",
        "currency",
        "timezone_name",
        "end_advertiser",
        "end_advertiser_name",
        "funding_source",
        "invoicing_emails",
      ],
      d = {
        fetchAllAdAccountsForBrand: function (a, l, s) {
          var t,
            u,
            c = (t = o("BusinessManagerGraphAPI.brands"))
              .get(i.id)
              .object("business", a)
              .edge("owned_ad_accounts")
              .get()
              .then((u = o("GraphAPIPaging")).allPages()),
            d = t
              .get(i.id)
              .object("business", a)
              .edge("pending_owned_ad_accounts")
              .get()
              .then(u.allPages()),
            m = t
              .get(i.id)
              .object("business", a)
              .edge("client_ad_accounts")
              .get()
              .then(u.allPages()),
            p = t
              .get(i.id)
              .object("business", a)
              .edge("pending_client_ad_accounts")
              .get()
              .then(u.allPages());
          r("promiseDone")(
            (e || (e = n("Promise"))).all([c, d, m, p]),
            function (e) {
              var t = e[0],
                n = e[1],
                o = e[2],
                a = e[3],
                i = t.data.concat(n.data, o.data, a.data);
              l(
                r("createObjectBy")(i, function (e) {
                  return e.account_id;
                }),
              );
            },
            function (e) {
              s();
            },
          );
        },
        fetchAllOwnedAdAccountsForBrand: function (t, n, a) {
          var e = o("GraphDAO.brands").forBrand(t);
          e.fetch.ownedAdAccountsForBrand.accumulate(
            function (t) {
              (n(
                r("createObjectBy")(t, function (e) {
                  return e.account_id;
                }),
              ),
                e.fetch.ownedAdAccountsForBrand.clearCache());
            },
            {
              brandID: t,
              fields: c,
              limit: r("AppConstants.brands").DEFAULT_API_ACCUMULATE_LIMIT,
              summary: !0,
              handleError: function (t, n, r) {
                (o("AnalyticsLogger.brands").logApiCall(n, r), a());
              },
            },
          );
        },
        fetchAllClientAdAccountsForBrand: function (t, n, a) {
          var e = o("GraphDAO.brands").forBrand(t);
          e.fetch.clientAdAccountsForBrand.accumulate(
            function (t) {
              (n(
                r("createObjectBy")(t, function (e) {
                  return e.account_id;
                }),
              ),
                e.fetch.clientAdAccountsForBrand.clearCache());
            },
            {
              brandID: t,
              fields: c.concat(["permitted_roles"]),
              limit: r("AppConstants.brands").DEFAULT_API_ACCUMULATE_LIMIT,
              summary: !0,
              handleError: function (t, n, r) {
                (o("AnalyticsLogger.brands").logApiCall(n, r), a());
              },
            },
          );
        },
        fetchAuthorizedAdAccountsForApp: function (t, n, a, l) {
          r("promiseDone")(
            r("GraphAPI")(r("AppConstants.brands").GRAPH_API_VERSION, i.id)
              .object("application", n)
              .edge("authorized_adaccounts")
              .get({ fields: u, business: t })
              .then(o("GraphAPIPaging").allPages()),
            a,
            l,
          );
        },
        fetchAllAdAccountsForUser: function (t, n, a, i) {
          var e = o("GraphDAO.brands").forBrand(n);
          e.fetch.accountsForUser.accumulate(
            function (t) {
              (i(t), e.fetch.accountsForUser.clearCache());
            },
            {
              access_token: a,
              fields: s,
              limit: r("AppConstants.brands").DEFAULT_API_ACCUMULATE_LIMIT,
              handleError: function (t, n, r) {
                (o("AnalyticsLogger.brands").logApiCall(n, r), i([]));
              },
            },
          );
        },
      },
      m = d;
    l.default = m;
  },
  98,
);
