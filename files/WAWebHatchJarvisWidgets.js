__d(
  "WAWebHatchJarvisWidgets",
  [
    "WALinkify",
    "WAWebHatchApiKeyGating",
    "WAWebHatchBrowserTask",
    "WAWebHatchJarvisMarkdownText",
    "WAWebHatchJarvisMedia",
    "WAWebHatchJsonReaders",
    "WAWebHatchPeerInviteUrl",
    "WAWebHatchSecureCredentialDecoder",
    "WAWebHatchSpaceRoute",
    "WAWebHatchUrl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["id", "message"],
      s = 6,
      u = 20,
      c = 35,
      d = 16,
      m = 1,
      p = 85.05112878,
      _ = 180,
      f = new Set(["building", "failed", "pending"]),
      g = new Set(["file", "flight"]),
      h = 1,
      y = "share";
    function C(e) {
      var t = e.rows.length === 1 ? e.rows[0].flight : null;
      return t != null &&
        ((t.bookingTitle != null && t.bookingMessage != null) ||
          t.detailsUrl != null)
        ? t
        : null;
    }
    function b(e) {
      var t = e.flight;
      if (t == null) return e.title;
      var n = [t.airline, t.price].filter(Boolean).join(" \xB7 ");
      return n !== "" ? n : e.title;
    }
    function v(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    function S(e, t) {
      var n = v(o("WAWebHatchJsonReaders").readString(e, "type")),
        r =
          n === "connector" || n === "connector_reconnect"
            ? "CONNECT"
            : n === "connector_add_account"
              ? "ADD_ACCOUNT"
              : n === "connector_scope"
                ? "ADD_SCOPE"
                : null,
        a = o("WAWebHatchJsonReaders").readObject(e, "data"),
        i = v(o("WAWebHatchJsonReaders").readString(a, "connector_id")),
        l = v(o("WAWebHatchJsonReaders").readString(e, "title")),
        s = o("WAWebHatchUrl").toHttpsUrl(
          o("WAWebHatchJsonReaders").readString(a, "url"),
        );
      return n == null || r == null || i == null || l == null || s == null
        ? null
        : {
            __typename: "GenAIMuseConnectorActionCardPrimitive",
            account_id: v(
              o("WAWebHatchJsonReaders").readString(a, "account_id"),
            ),
            action: r,
            action_url: s,
            card_id: t != null ? t : n + "/" + i,
            connector_id: i,
            image_url: o("WAWebHatchUrl").toHttpsUrl(
              o("WAWebHatchJsonReaders").readString(e, "image_url"),
            ),
            scope_key:
              r === "ADD_SCOPE"
                ? v(o("WAWebHatchJsonReaders").readString(a, "scope_key"))
                : null,
            subtitle: v(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
            title: l,
          };
    }
    function R(e, t) {
      var n = o("WAWebHatchUrl").getHatchConnectLinkConnectorId(e.linkUrl);
      return e.linkUrl == null ||
        n == null ||
        e.flight != null ||
        (o("WAWebHatchUrl").isHatchApiKeyConnectLink(e.linkUrl) &&
          !o("WAWebHatchApiKeyGating").isHatchApiKeyConnectEnabled())
        ? null
        : {
            __typename: "GenAIMuseConnectorActionCardPrimitive",
            action: "CONNECT",
            action_url: e.linkUrl,
            card_id: (t != null ? t : "list") + "/" + n,
            connector_id: n,
            image_url: o("WAWebHatchUrl").toWebUrl(e.imageUrl),
            subtitle: e.body,
            title: e.title,
          };
    }
    function L(e, t) {
      var n,
        r,
        a = v(o("WAWebHatchJsonReaders").readString(e, "title")),
        i = o(
          "WAWebHatchSecureCredentialDecoder",
        ).readHatchSecureCredentialCaptureLink(
          o("WAWebHatchJsonReaders").readString(
            o("WAWebHatchJsonReaders").readObject(e, "data"),
            "url",
          ),
        ),
        l = function (t) {
          return v(i == null ? void 0 : i.get(t));
        },
        s = o("WAWebHatchUrl").toHttpsUrl(l("page_url"));
      if (
        o("WAWebHatchJsonReaders").readString(e, "type") !==
          "credentials_vault" ||
        t == null ||
        a == null ||
        s == null
      )
        return null;
      var u = new URL(s),
        c = l("verification_code_label");
      return {
        __typename: "GenAISecureCredentialRequestPrimitive",
        capture_kind: c != null ? "VERIFICATION_CODE" : "SIGN_IN",
        fields:
          c != null
            ? [se("VERIFICATION_CODE", c, !0)]
            : [
                se("USERNAME", (n = l("username_label")) != null ? n : "", !1),
                se("PASSWORD", (r = l("password_label")) != null ? r : "", !0),
              ],
        host: u.hostname,
        page_url: s,
        request_id: t,
        status: "PENDING",
        subtitle: v(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
        title: a,
      };
    }
    function E(e) {
      var t,
        n,
        r,
        a,
        i =
          (t = v(o("WAWebHatchJsonReaders").readString(e, "display_name"))) !=
          null
            ? t
            : v(o("WAWebHatchJsonReaders").readString(e, "name"));
      if (i == null) return null;
      var l =
          (n = v(o("WAWebHatchJsonReaders").readString(e, "space_slug"))) !=
          null
            ? n
            : v(o("WAWebHatchJsonReaders").readString(e, "slug")),
        s = f.has(
          (r =
            (a = v(
              o("WAWebHatchJsonReaders").readString(e, "construction_status"),
            )) == null
              ? void 0
              : a.toLowerCase()) != null
            ? r
            : "",
        );
      return {
        __typename: "GenAISpaceCardPrimitive",
        artifact_ref: l != null ? l : i,
        can_open: l != null && !s,
        display_name: i,
        slug: l,
        source: "LOCAL",
        status: s ? "CONSTRUCTING" : "READY",
      };
    }
    function k(e) {
      var t = v(o("WAWebHatchJsonReaders").readString(e, "title")),
        n = o("WAWebHatchJsonReaders").readObject(e, "content"),
        r = I(o("WAWebHatchJsonReaders").readString(n, "type"));
      if (t == null || r == null) return null;
      var a =
          r === "briefing"
            ? o("WAWebHatchJsonReaders").readObject(n, "data")
            : null,
        i = v(o("WAWebHatchJsonReaders").readString(a, "artifact_slug"));
      return {
        artifactSlug:
          i != null ? o("WAWebHatchSpaceRoute").toHatchSpaceSlug(i) : null,
        byline: v(o("WAWebHatchJsonReaders").readString(e, "byline")),
        contentType: r,
        emoji: v(o("WAWebHatchJsonReaders").readString(e, "emoji")),
        heroPath: T(o("WAWebHatchJsonReaders").readObject(e, "body_preview")),
        path: v(o("WAWebHatchJsonReaders").readString(a, "path")),
        title: t,
      };
    }
    function I(e) {
      return e === "briefing"
        ? "briefing"
        : e === "relationship_brief"
          ? "relationship_brief"
          : null;
    }
    function T(e) {
      return o("WAWebHatchJsonReaders").readString(e, "type") === "Image"
        ? v(
            o("WAWebHatchJsonReaders").readString(
              o("WAWebHatchJsonReaders").readObject(e, "data"),
              "path",
            ),
          )
        : null;
    }
    function D(e) {
      var t,
        n,
        r,
        a = o("WAWebHatchBrowserTask").decodeHatchBrowserTask(e),
        i = v(a == null ? void 0 : a.browserTaskID);
      if (a == null || i == null) return null;
      var l = o("WAWebHatchJsonReaders").readObject(e, "current_site"),
        s = v(a.displayStatus),
        u = v(a.status);
      return {
        __typename: "GenAIBrowserTaskPrimitive",
        activity_title: v(a.activityTitle),
        browser_task_id: i,
        current_site:
          l != null
            ? {
                __typename: "GenAIBrowserTaskSite",
                domain: v(a.siteDomain),
                page_title: v(a.pageTitle),
                url: o("WAWebHatchUrl").toWebUrl(
                  o("WAWebHatchJsonReaders").readString(l, "url"),
                ),
              }
            : null,
        preview_available: a.previewAvailable === !0,
        state: ae(u, s),
        status: u != null ? u : "",
        status_label: s,
        title:
          (t =
            (n = v(a.title)) != null
              ? n
              : v(
                  o("WAWebHatchJsonReaders").readString(
                    o("WAWebHatchJsonReaders").readObject(e, "latest_tab"),
                    "title",
                  ),
                )) != null
            ? t
            : v(a.pageTitle),
        updated_at_ms: a.updatedAtMs,
        version: (r = a.version) != null ? r : 0,
      };
    }
    function x(e, t) {
      return o("WAWebHatchJsonReaders")
        .readObjects(e, "products")
        .flatMap(function (e) {
          var n,
            r,
            a,
            i,
            l =
              (n = v(o("WAWebHatchJsonReaders").readString(e, "name"))) != null
                ? n
                : v(o("WAWebHatchJsonReaders").readString(e, "product_name")),
            s = o("WAWebHatchUrl").toWebUrl(
              o("WAWebHatchJsonReaders").readString(e, "url"),
            );
          return l == null || s == null
            ? []
            : [
                {
                  brand:
                    (r =
                      (a = v(
                        o("WAWebHatchJsonReaders").readString(
                          e,
                          "retailer_name",
                        ),
                      )) != null
                        ? a
                        : v(
                            o("WAWebHatchJsonReaders").readString(
                              e,
                              "merchant",
                            ),
                          )) != null
                      ? r
                      : P(s),
                  imageUrl: $(
                    o("WAWebHatchJsonReaders").readString(e, "image_url"),
                    t,
                  ),
                  price:
                    (i = v(
                      o("WAWebHatchJsonReaders").readString(e, "sale_price"),
                    )) != null
                      ? i
                      : v(o("WAWebHatchJsonReaders").readString(e, "price")),
                  productUrl: s,
                  title: l,
                },
              ];
        });
    }
    function $(e, t) {
      return e != null &&
        o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e) &&
        t.has(e)
        ? e
        : null;
    }
    function P(e) {
      return new URL(e).hostname.replace(/^www\./, "");
    }
    function N(e, t) {
      var n,
        r = o("WAWebHatchUrl").toWebUrl(
          o("WAWebHatchJsonReaders").readString(e, "url"),
        );
      return r == null
        ? null
        : {
            description: v(
              o("WAWebHatchJsonReaders").readString(e, "description"),
            ),
            imageUrl: Q(o("WAWebHatchJsonReaders").readString(e, "image_url")),
            siteName: v(o("WAWebHatchJsonReaders").readString(e, "site_name")),
            title:
              (n = v(o("WAWebHatchJsonReaders").readString(e, "title"))) != null
                ? n
                : le(t, r),
            url: r,
          };
    }
    function M(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(e, "typed_data"),
        r = o("WAWebHatchJsonReaders").readObjects(n, "elements").filter(A);
      if (
        o("WAWebHatchJsonReaders").readNumber(n, "schema_version") !== m ||
        !r.every(F)
      )
        return null;
      var a = r
        .map(function (e) {
          return B(e, t);
        })
        .filter(Boolean);
      return a.length > 0 && a.length <= c ? { places: a } : null;
    }
    function w(e) {
      var t,
        n,
        r = (n = o("WAWebHatchJsonReaders")).readString(e, "invitation_url"),
        a = v(n.readString(e, "button_label")),
        i = v(n.readString(e, "title")),
        l = v(n.readString(e, "body"));
      if (
        o("WAWebHatchJsonReaders").readNumber(e, "version") !== h ||
        o("WAWebHatchJsonReaders").readString(e, "action") !== y ||
        r == null ||
        !o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(r) ||
        a == null ||
        (i == null && l == null)
      )
        return null;
      var s =
        (t = v(o("WAWebHatchJsonReaders").readString(e, "share_text"))) != null
          ? t
          : r;
      return U(r, s)
        ? { body: l, buttonLabel: a, shareText: s, title: i }
        : null;
    }
    function A(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "kind");
      return t === "rich_place" || t === "marker";
    }
    function F(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "coordinate");
      return (
        O(o("WAWebHatchJsonReaders").readNumber(t, "latitude"), p) &&
        O(o("WAWebHatchJsonReaders").readNumber(t, "longitude"), _) &&
        (o("WAWebHatchJsonReaders").readString(e, "kind") === "marker" ||
          q(o("WAWebHatchJsonReaders").readString(e, "name")) != null)
      );
    }
    function O(e, t) {
      return e != null && Math.abs(e) <= t;
    }
    function B(e, t) {
      var n,
        r = (n = o("WAWebHatchJsonReaders")).readObject(e, "coordinate"),
        a = n.readNumber(r, "latitude"),
        i = n.readNumber(r, "longitude"),
        l = n.readString(e, "kind") === "rich_place",
        s = q(n.readString(e, l ? "name" : "title"));
      return a == null || i == null || s == null
        ? null
        : {
            category: l
              ? q(o("WAWebHatchJsonReaders").readString(e, "category"))
              : null,
            description: q(
              o("WAWebHatchJsonReaders").readString(
                e,
                l ? "description" : "subtitle",
              ),
            ),
            imageUrl: W(
              o("WAWebHatchJsonReaders").readString(
                e,
                l ? "photo_url" : "background_image_url",
              ),
              t,
            ),
            lat: a,
            lng: i,
            name: s,
          };
    }
    function W(e, t) {
      var n;
      return e != null &&
        o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e) &&
        ((n = t.get(e)) == null ? void 0 : n.url) === e
        ? e
        : null;
    }
    function q(e) {
      return v(
        e != null
          ? o("WAWebHatchJarvisMarkdownText").getPlainTextFromJarvisMarkdown(e)
          : null,
      );
    }
    function U(e, t) {
      var n = o("WALinkify").findLinks(t);
      return n.length === 1 && n[0].url === e;
    }
    function V(e) {
      var t = o("WAWebHatchJsonReaders").readObjects(e, "items"),
        n = t.map(z).filter(Boolean);
      return n.length === 0
        ? null
        : {
            moreRows: G(
              t,
              o("WAWebHatchJsonReaders").readObjects(e, "more_items"),
              n,
            ),
            rows: n,
            subtitle: v(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
            title: v(o("WAWebHatchJsonReaders").readString(e, "title")),
          };
    }
    function H(e) {
      return e.flatMap(function (e) {
        var t = v(o("WAWebHatchJsonReaders").readString(e, "label"));
        return t != null
          ? [
              {
                isDisabled:
                  o("WAWebHatchJsonReaders").readBool(e, "disabled") === !0,
                label: t,
                url: o("WAWebHatchUrl").toWebUrl(
                  o("WAWebHatchJsonReaders").readString(e, "url"),
                ),
              },
            ]
          : [];
      });
    }
    function G(e, t, n) {
      if (
        [].concat(e, t).some(function (e) {
          return g.has(o("WAWebHatchJsonReaders").readString(e, "type"));
        })
      )
        return [];
      var r = new Set(
        n.map(function (e) {
          return JSON.stringify(e);
        }),
      );
      return t
        .slice(0, Math.max(0, u - e.length))
        .map(z)
        .filter(Boolean)
        .filter(function (e) {
          var t = JSON.stringify(e),
            n = !r.has(t);
          return (r.add(t), n);
        });
    }
    function z(e) {
      var t = v(o("WAWebHatchJsonReaders").readString(e, "title"));
      if (t == null) return null;
      var n = o("WAWebHatchJsonReaders").readString(e, "type"),
        r = o("WAWebHatchJsonReaders").readObject(e, "data");
      return {
        body: v(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
        flight:
          n === "flight"
            ? X(o("WAWebHatchJsonReaders").readObject(r, "flight_data"))
            : null,
        imageUrl: Q(o("WAWebHatchJsonReaders").readString(e, "image_url")),
        linkUrl: j(n, r),
        metaText: v(o("WAWebHatchJsonReaders").readString(e, "tertiary_title")),
        replyText:
          n === "send_message"
            ? v(o("WAWebHatchJsonReaders").readString(r, "text"))
            : null,
        title: t,
      };
    }
    function j(e, t) {
      return e === "link"
        ? o("WAWebHatchUrl").toWebUrl(
            o("WAWebHatchJsonReaders").readString(t, "url"),
          )
        : e === "generic"
          ? K(o("WAWebHatchJsonReaders").readObject(t, "experience_data"))
          : null;
    }
    function K(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "website_action");
      return o("WAWebHatchJsonReaders").readString(t, "type") === "open_url"
        ? o("WAWebHatchUrl").toHttpsUrl(
            o("WAWebHatchJsonReaders").readString(t, "url"),
          )
        : null;
    }
    function Q(e) {
      return e != null && o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e)
        ? e
        : o("WAWebHatchUrl").toWebUrl(e);
    }
    function X(e) {
      return e == null
        ? null
        : babelHelpers.extends({}, Z(e), {
            airline: v(o("WAWebHatchJsonReaders").readString(e, "airline")),
            bookingMessage: v(
              o("WAWebHatchJsonReaders").readString(e, "response_message"),
            ),
            bookingTitle: v(
              o("WAWebHatchJsonReaders").readString(e, "cta_text"),
            ),
            detailsUrl: o("WAWebHatchUrl").toWebUrl(
              o("WAWebHatchJsonReaders").readString(e, "flight_link"),
            ),
            fareOptions: Y(
              o("WAWebHatchJsonReaders").readObjects(e, "fare_options"),
            ),
            legs: o("WAWebHatchJsonReaders")
              .readObjects(e, "slices")
              .map(function (e) {
                return {
                  arriveTime: v(
                    o("WAWebHatchJsonReaders").readString(
                      o("WAWebHatchJsonReaders").readObject(e, "arrive"),
                      "short_timestamp_string",
                    ),
                  ),
                  cabin: ne(e)
                    ? null
                    : v(o("WAWebHatchJsonReaders").readString(e, "cabin")),
                  departTime: v(
                    o("WAWebHatchJsonReaders").readString(
                      o("WAWebHatchJsonReaders").readObject(e, "depart"),
                      "short_timestamp_string",
                    ),
                  ),
                  duration: v(
                    o("WAWebHatchJsonReaders").readString(e, "duration"),
                  ),
                  fareBrand: v(
                    o("WAWebHatchJsonReaders").readString(e, "fare_brand"),
                  ),
                  from: v(o("WAWebHatchJsonReaders").readString(e, "from")),
                  hasMixedCabins: ne(e),
                  stops: o("WAWebHatchJsonReaders").readNumber(e, "stops"),
                  to: v(o("WAWebHatchJsonReaders").readString(e, "to")),
                };
              }),
            price: v(o("WAWebHatchJsonReaders").readString(e, "price")),
            priceBreakdown: o("WAWebHatchJsonReaders")
              .readObjects(e, "price_breakdown")
              .slice(0, d)
              .map(re)
              .filter(Boolean),
          });
    }
    function Y(t) {
      var n = t.slice(0, s).map(J).filter(Boolean),
        r = function (t, n) {
          return (
            n != null &&
            t.filter(function (e) {
              return e === n;
            }).length === 1
          );
        },
        o = n.map(function (e) {
          return e.id;
        }),
        a = n.map(function (e) {
          return e.message;
        });
      return n.map(function (t) {
        var n = t.id,
          i = t.message,
          l = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return babelHelpers.extends({}, l, {
          bookingMessage: r(o, n) && r(a, i) ? i : null,
        });
      });
    }
    function J(e) {
      var t = o("WAWebHatchJsonReaders").readObjects(e, "slices"),
        n = ee(t, function (e) {
          return v(o("WAWebHatchJsonReaders").readString(e, "fare_brand"));
        }),
        r = ee(t, function (e) {
          return ne(e)
            ? null
            : v(o("WAWebHatchJsonReaders").readString(e, "cabin"));
        }),
        a = te(t),
        i = v(o("WAWebHatchJsonReaders").readString(e, "price"));
      return n == null && r == null && !a && i == null
        ? null
        : babelHelpers.extends({}, Z(e), {
            brand: n,
            cabin: r,
            hasMixedCabins: a,
            id: v(o("WAWebHatchJsonReaders").readString(e, "id")),
            message: v(
              o("WAWebHatchJsonReaders").readString(e, "response_message"),
            ),
            price: i,
          });
    }
    function Z(e) {
      var t,
        n = (t = o("WAWebHatchJsonReaders")).readObject(e, "bags");
      return {
        carryOnBags: t.readNumber(n, "carry_on"),
        changePenalty: v(t.readString(e, "change_penalty")),
        changePenaltyStatus: v(t.readString(e, "change_penalty_status")),
        checkedBags: t.readNumber(n, "checked"),
        isChangeable: oe(t.readString(e, "changeable")),
        isRefundable: oe(t.readString(e, "refundable")),
        refundPenalty: v(t.readString(e, "refund_penalty")),
        refundPenaltyStatus: v(t.readString(e, "refund_penalty_status")),
      };
    }
    function ee(e, t) {
      var n = e.map(t),
        r = n[0];
      return r != null &&
        n.every(function (e) {
          return e === r;
        })
        ? r
        : null;
    }
    function te(e) {
      var t = new Set(
        e
          .map(function (e) {
            return v(o("WAWebHatchJsonReaders").readString(e, "cabin"));
          })
          .filter(Boolean),
      );
      return e.some(ne) || t.size > 1;
    }
    function ne(e) {
      return o("WAWebHatchJsonReaders").readBool(e, "cabin_varies") === !0;
    }
    function re(e) {
      var t = v(o("WAWebHatchJsonReaders").readString(e, "price"));
      return t != null
        ? {
            price: t,
            type: v(o("WAWebHatchJsonReaders").readString(e, "type")),
          }
        : null;
    }
    function oe(e) {
      return e === "yes" ? !0 : e === "no" ? !1 : null;
    }
    function ae(e, t) {
      var n = ie(t);
      return n === "starting"
        ? "STARTING"
        : (function (e) {
            return e === "queued"
              ? "QUEUED"
              : e === "starting"
                ? "STARTING"
                : e === "awaiting_user_input"
                  ? "WAITING"
                  : e === "needs_user"
                    ? "NEEDS_USER"
                    : e === "user_controlled"
                      ? "PAUSED"
                      : e === "completed"
                        ? "COMPLETED"
                        : e === "failed"
                          ? "FAILED"
                          : e === "superseded"
                            ? n === "needs_you"
                              ? "NEEDS_USER"
                              : "STOPPED"
                            : "WORKING";
          })(ie(e));
    }
    function ie(e) {
      return (e != null ? e : "").toLowerCase().replace(/[- ]/g, "_");
    }
    function le(e, t) {
      var n = e.trim(),
        r = "](" + t + ")";
      if (!n.startsWith("[") || !n.endsWith(r)) return null;
      var o = n.slice(1, -r.length).trim();
      return o === "" || o === t || o.includes("](") ? null : o;
    }
    function se(e, t, n) {
      return {
        __typename: "GenAISecureCredentialField",
        is_secret: n,
        label: t,
        name: e,
      };
    }
    ((l.hatchJarvisSoleFlight = C),
      (l.hatchJarvisListRowTitle = b),
      (l.text = v),
      (l.connectorCard = S),
      (l.connectorCardForRow = R),
      (l.secureCredential = L),
      (l.spaceCard = E),
      (l.letter = k),
      (l.browserTask = D),
      (l.productCards = x),
      (l.siteName = P),
      (l.linkCard = N),
      (l.localMap = M),
      (l.pairingLauncher = w),
      (l.list = V),
      (l.actionButtons = H));
  },
  98,
);
