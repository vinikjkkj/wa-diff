__d(
  "WAWebBusinessProfileJob",
  [
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WAWap",
    "WAWebBackendErrors",
    "WAWebBizCatalogManagementUpdateCommerceSettings",
    "WAWebBizGetPriceTiersQuery",
    "WAWebGetFormattedCatalogJid",
    "WAWebMaybeThrowCatalogErrors",
    "WAWebUserUtils",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new (r("WADeprecatedWapParser"))(
      "businessProfileResponse",
      function (e) {
        (e.assertTag("iq"), e.assertFromServer());
      },
    );
    function s(e) {
      var t = e.config,
        n = e.note,
        r = e.timezone,
        a = [];
      Object.keys(t).forEach(function (e) {
        var n = t[e];
        if (n != null) {
          var r = n.hours,
            o = n.mode;
          if (r)
            for (var i of r) {
              var l = i[0],
                s = i[1];
              a.push({ day_of_week: e, mode: o, open_time: l, close_time: s });
            }
          else a.push({ day_of_week: e, mode: o });
        }
      });
      var i = [];
      return (
        n != null &&
          n !== "" &&
          i.push(o("WAWap").wap("business_hours_note", null, n)),
        i.push.apply(
          i,
          a.map(function (e) {
            var t = o("WAWap").wap("business_hours_config", {
              day_of_week: o("WAWap").CUSTOM_STRING(e.day_of_week),
              mode: o("WAWap").CUSTOM_STRING(e.mode),
              open_time:
                e.open_time != null
                  ? o("WAWap").CUSTOM_STRING(e.open_time.toString())
                  : o("WAWap").DROP_ATTR,
              close_time:
                e.close_time != null
                  ? o("WAWap").CUSTOM_STRING(e.close_time.toString())
                  : o("WAWap").DROP_ATTR,
            });
            return t;
          }),
        ),
        o("WAWap").wap(
          "business_hours",
          {
            timezone:
              r != null && r !== ""
                ? o("WAWap").CUSTOM_STRING(r)
                : o("WAWap").DROP_ATTR,
          },
          i,
        )
      );
    }
    async function u(e) {
      var t,
        n = o("WAWebUserUtils").getMeUserOrThrow(),
        a = await o(
          "WAWebBizCatalogManagementUpdateCommerceSettings",
        ).updateCommerceSettings({
          biz_jid:
            (t = o("WAWebGetFormattedCatalogJid").getFormattedCatalogJid(n)) !=
            null
              ? t
              : n.toJid(),
          cart_enabled: e,
        });
      if (a.type === "success") return a.result;
      throw (
        a.type === "graphql-error"
          ? o(
              "WAWebMaybeThrowCatalogErrors",
            ).maybeThrowLocalErrorForCatalogQuery(a.error)
          : a.type,
        r("err")(
          "updateCartEnabledGraphQL: error handling flow not implemented for " +
            JSON.stringify(a),
        )
      );
    }
    async function c(e) {
      return u(e);
    }
    async function d(t) {
      var n,
        r = t.address,
        a = t.businessHours,
        i = t.categories,
        l = t.description,
        u = t.email,
        c = t.latitude,
        d = t.longitude,
        p = t.priceTier,
        _ = t.serviceAreas,
        f = t.website,
        g = (n = o("WAWap")).wap(
          "iq",
          {
            to: n.S_WHATSAPP_NET,
            xmlns: "w:biz",
            id: n.generateId(),
            type: "set",
          },
          n.wap(
            "business_profile",
            { v: "3", mutation_type: "delta" },
            m("address", r),
            c !== void 0 ? o("WAWap").wap("latitude", null, String(c)) : null,
            d !== void 0 ? o("WAWap").wap("longitude", null, String(d)) : null,
            m("description", l),
            m("email", u),
            f && f.length === 0 ? o("WAWap").wap("website", null) : null,
            f && f.length > 0
              ? o("WAWap").wap("website", null, f[0].url)
              : null,
            f && f.length > 1
              ? o("WAWap").wap("website", null, f[1].url)
              : null,
            i
              ? o("WAWap").wap(
                  "categories",
                  null,
                  i.map(function (e) {
                    return o("WAWap").wap("category", {
                      id: o("WAWap").CUSTOM_STRING(e.id),
                    });
                  }),
                )
              : null,
            a ? s(a) : null,
            p !== void 0
              ? (function () {
                  var e =
                    p != null
                      ? o("WAWebBizGetPriceTiersQuery").getCachedPriceTierById(
                          p,
                        )
                      : { id: "0", symbol: "", description: "" };
                  return o("WAWap").wap(
                    "price_tier",
                    {
                      id: o("WAWap").CUSTOM_STRING(e.id),
                      symbol: o("WAWap").CUSTOM_STRING(e.symbol),
                    },
                    e.description,
                  );
                })()
              : null,
            _
              ? o("WAWap").wap(
                  "service_areas",
                  null,
                  _.map(function (e) {
                    var t;
                    return (t = o("WAWap")).wap(
                      "service_area",
                      null,
                      t.wap("area_description", null, e.areaDescription),
                      t.wap("area_radius_meters", null, String(e.radius)),
                      t.wap(
                        "area_center",
                        null,
                        t.wap("latitude", null, String(e.latitude)),
                        t.wap("longitude", null, String(e.longitude)),
                      ),
                    );
                  }),
                )
              : null,
          ),
        ),
        h = await o("WADeprecatedSendIq").deprecatedSendIq(g, e);
      if (!h.success)
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(h.errorCode);
    }
    function m(e, t) {
      return t === void 0
        ? null
        : o("WAWap").makeWapNode(e, null, t != null ? t : void 0);
    }
    async function p(t, n, r) {
      var a,
        i = (a = o("WAWap")).wap(
          "iq",
          {
            to: a.S_WHATSAPP_NET,
            xmlns: "w:biz",
            id: a.generateId(),
            type: "set",
          },
          a.wap(
            "business_profile",
            { v: "3", mutation_type: "delta" },
            a.wap("cover_photo", {
              op: "update",
              id: a.CUSTOM_STRING(t),
              ts: a.CUSTOM_STRING(n.toString()),
              token: a.CUSTOM_STRING(r),
            }),
          ),
        ),
        l = await o("WADeprecatedSendIq").deprecatedSendIq(i, e);
      if (!l.success)
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(l.errorCode);
    }
    async function _(t) {
      var n,
        r = (n = o("WAWap")).wap(
          "iq",
          {
            to: n.S_WHATSAPP_NET,
            xmlns: "w:biz",
            id: n.generateId(),
            type: "set",
          },
          n.wap(
            "business_profile",
            { v: "3", mutation_type: "delta" },
            n.wap("cover_photo", { op: "delete", id: n.CUSTOM_STRING(t) }),
          ),
        ),
        a = await o("WADeprecatedSendIq").deprecatedSendIq(r, e);
      if (!a.success)
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(a.errorCode);
    }
    ((l.updateCartEnabled = c),
      (l.editBusinessProfile = d),
      (l.sendCoverPhoto = p),
      (l.deleteCoverPhoto = _));
  },
  98,
);
