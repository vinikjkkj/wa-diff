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
      u = 50,
      c = 35,
      d = 16,
      m = 1,
      p = 85.05112878,
      _ = 180,
      f = new Set(["building", "failed", "pending"]),
      g = 1,
      h = "share";
    function y(e) {
      var t =
        e.rows.length === 1 && e.moreRows.length === 0
          ? e.rows[0].flight
          : null;
      return t != null &&
        ((t.bookingTitle != null && t.bookingMessage != null) ||
          t.detailsUrl != null)
        ? t
        : null;
    }
    function C(e) {
      var t = e.flight;
      if (t == null) return e.title;
      var n = [t.airline, t.price].filter(Boolean).join(" \xB7 ");
      return n !== "" ? n : e.title;
    }
    function b(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    function v(e, t) {
      var n = b(o("WAWebHatchJsonReaders").readString(e, "type")),
        r =
          n === "connector" || n === "connector_reconnect"
            ? "CONNECT"
            : n === "connector_add_account"
              ? "ADD_ACCOUNT"
              : n === "connector_scope"
                ? "ADD_SCOPE"
                : null,
        a = o("WAWebHatchJsonReaders").readObject(e, "data"),
        i = b(o("WAWebHatchJsonReaders").readString(a, "connector_id")),
        l = b(o("WAWebHatchJsonReaders").readString(e, "title")),
        s = o("WAWebHatchUrl").toHttpsUrl(
          o("WAWebHatchJsonReaders").readString(a, "url"),
        );
      return n == null || r == null || i == null || l == null || s == null
        ? null
        : {
            __typename: "GenAIMuseConnectorActionCardPrimitive",
            account_id: b(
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
                ? b(o("WAWebHatchJsonReaders").readString(a, "scope_key"))
                : null,
            subtitle: b(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
            title: l,
          };
    }
    function S(e, t) {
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
    function R(e, t) {
      var n,
        r,
        a = b(o("WAWebHatchJsonReaders").readString(e, "title")),
        i = o(
          "WAWebHatchSecureCredentialDecoder",
        ).readHatchSecureCredentialCaptureLink(
          o("WAWebHatchJsonReaders").readString(
            o("WAWebHatchJsonReaders").readObject(e, "data"),
            "url",
          ),
        ),
        l = function (t) {
          return b(i == null ? void 0 : i.get(t));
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
        subtitle: b(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
        title: a,
      };
    }
    function L(e) {
      var t,
        n,
        r,
        a,
        i =
          (t = b(o("WAWebHatchJsonReaders").readString(e, "display_name"))) !=
          null
            ? t
            : b(o("WAWebHatchJsonReaders").readString(e, "name"));
      if (i == null) return null;
      var l =
          (n = b(o("WAWebHatchJsonReaders").readString(e, "space_slug"))) !=
          null
            ? n
            : b(o("WAWebHatchJsonReaders").readString(e, "slug")),
        s = f.has(
          (r =
            (a = b(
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
        can_open:
          l != null &&
          !s &&
          o("WAWebHatchJsonReaders").readBool(e, "can_open") !== !1,
        display_name: i,
        icon: o("WAWebHatchJsonReaders").readObject(e, "icon"),
        slug: l,
        source: "LOCAL",
        status: s ? "CONSTRUCTING" : "READY",
        thumbnail: o("WAWebHatchJsonReaders").readObject(e, "thumbnail"),
      };
    }
    function E(e) {
      var t = b(o("WAWebHatchJsonReaders").readString(e, "title")),
        n = o("WAWebHatchJsonReaders").readObject(e, "content"),
        r = k(o("WAWebHatchJsonReaders").readString(n, "type"));
      if (t == null || r == null) return null;
      var a =
          r === "briefing"
            ? o("WAWebHatchJsonReaders").readObject(n, "data")
            : null,
        i = b(o("WAWebHatchJsonReaders").readString(a, "artifact_slug"));
      return {
        artifactSlug:
          i != null ? o("WAWebHatchSpaceRoute").toHatchSpaceSlug(i) : null,
        byline: b(o("WAWebHatchJsonReaders").readString(e, "byline")),
        contentType: r,
        emoji: b(o("WAWebHatchJsonReaders").readString(e, "emoji")),
        heroPath: I(o("WAWebHatchJsonReaders").readObject(e, "body_preview")),
        path: b(o("WAWebHatchJsonReaders").readString(a, "path")),
        title: t,
      };
    }
    function k(e) {
      return e === "briefing"
        ? "briefing"
        : e === "relationship_brief"
          ? "relationship_brief"
          : null;
    }
    function I(e) {
      return o("WAWebHatchJsonReaders").readString(e, "type") === "Image"
        ? b(
            o("WAWebHatchJsonReaders").readString(
              o("WAWebHatchJsonReaders").readObject(e, "data"),
              "path",
            ),
          )
        : null;
    }
    function T(e) {
      var t,
        n,
        r,
        a,
        i,
        l = o("WAWebHatchBrowserTask").decodeHatchBrowserTask(e),
        s = b(l == null ? void 0 : l.browserTaskID);
      if (l == null || s == null) return null;
      var u = o("WAWebHatchJsonReaders").readObject(e, "current_site"),
        c = b(l.displayStatus),
        d = b(l.status);
      return {
        __typename: "GenAIBrowserTaskPrimitive",
        activity_title: b(l.activityTitle),
        browser_task_id: s,
        current_site:
          u != null
            ? {
                __typename: "GenAIBrowserTaskSite",
                domain: b(l.siteDomain),
                page_title: b(l.pageTitle),
                url: o("WAWebHatchUrl").toWebUrl(
                  o("WAWebHatchJsonReaders").readString(u, "url"),
                ),
              }
            : null,
        preview_available: l.previewAvailable === !0,
        state:
          (t = b(o("WAWebHatchJsonReaders").readString(e, "state"))) != null
            ? t
            : ae(d, c),
        status: d != null ? d : "",
        status_label:
          (n = b(o("WAWebHatchJsonReaders").readString(e, "status_label"))) !=
          null
            ? n
            : c,
        terminal_reason: l.terminalReason,
        title:
          (r =
            (a = b(l.title)) != null
              ? a
              : b(
                  o("WAWebHatchJsonReaders").readString(
                    o("WAWebHatchJsonReaders").readObject(e, "latest_tab"),
                    "title",
                  ),
                )) != null
            ? r
            : b(l.pageTitle),
        updated_at_ms: l.updatedAtMs,
        version: (i = l.version) != null ? i : 0,
      };
    }
    function D(e, t) {
      return o("WAWebHatchJsonReaders")
        .readObjects(e, "products")
        .flatMap(function (e) {
          var n,
            r,
            a,
            i,
            l =
              (n = b(o("WAWebHatchJsonReaders").readString(e, "name"))) != null
                ? n
                : b(o("WAWebHatchJsonReaders").readString(e, "product_name")),
            s = o("WAWebHatchUrl").toWebUrl(
              o("WAWebHatchJsonReaders").readString(e, "url"),
            );
          return l == null || s == null
            ? []
            : [
                {
                  brand:
                    (r =
                      (a = b(
                        o("WAWebHatchJsonReaders").readString(
                          e,
                          "retailer_name",
                        ),
                      )) != null
                        ? a
                        : b(
                            o("WAWebHatchJsonReaders").readString(
                              e,
                              "merchant",
                            ),
                          )) != null
                      ? r
                      : $(s),
                  imageUrl: x(
                    o("WAWebHatchJsonReaders").readString(e, "image_url"),
                    t,
                  ),
                  price:
                    (i = b(
                      o("WAWebHatchJsonReaders").readString(e, "sale_price"),
                    )) != null
                      ? i
                      : b(o("WAWebHatchJsonReaders").readString(e, "price")),
                  productUrl: s,
                  title: l,
                },
              ];
        });
    }
    function x(e, t) {
      return e != null &&
        o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e) &&
        t.has(e)
        ? e
        : null;
    }
    function $(e) {
      return new URL(e).hostname.replace(/^www\./, "");
    }
    function P(e, t) {
      var n,
        r = o("WAWebHatchUrl").toWebUrl(
          o("WAWebHatchJsonReaders").readString(e, "url"),
        );
      return r == null
        ? null
        : {
            description: b(
              o("WAWebHatchJsonReaders").readString(e, "description"),
            ),
            imageUrl: Q(o("WAWebHatchJsonReaders").readString(e, "image_url")),
            siteName: b(o("WAWebHatchJsonReaders").readString(e, "site_name")),
            title:
              (n = b(o("WAWebHatchJsonReaders").readString(e, "title"))) != null
                ? n
                : le(t, r),
            url: r,
          };
    }
    function N(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(e, "typed_data"),
        r = o("WAWebHatchJsonReaders").readObjects(n, "elements").filter(w);
      if (
        o("WAWebHatchJsonReaders").readNumber(n, "schema_version") !== m ||
        !r.every(A)
      )
        return null;
      var a = r
        .map(function (e) {
          return O(e, t);
        })
        .filter(Boolean);
      return a.length > 0 && a.length <= c ? { places: a } : null;
    }
    function M(e) {
      var t,
        n,
        r = (n = o("WAWebHatchJsonReaders")).readString(e, "invitation_url"),
        a = b(n.readString(e, "button_label")),
        i = b(n.readString(e, "title")),
        l = b(n.readString(e, "body"));
      if (
        o("WAWebHatchJsonReaders").readNumber(e, "version") !== g ||
        o("WAWebHatchJsonReaders").readString(e, "action") !== h ||
        r == null ||
        !o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(r) ||
        a == null ||
        (i == null && l == null)
      )
        return null;
      var s =
        (t = b(o("WAWebHatchJsonReaders").readString(e, "share_text"))) != null
          ? t
          : r;
      return q(r, s)
        ? { body: l, buttonLabel: a, shareText: s, title: i }
        : null;
    }
    function w(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "kind");
      return t === "rich_place" || t === "marker";
    }
    function A(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "coordinate");
      return (
        F(o("WAWebHatchJsonReaders").readNumber(t, "latitude"), p) &&
        F(o("WAWebHatchJsonReaders").readNumber(t, "longitude"), _) &&
        (o("WAWebHatchJsonReaders").readString(e, "kind") === "marker" ||
          W(o("WAWebHatchJsonReaders").readString(e, "name")) != null)
      );
    }
    function F(e, t) {
      return e != null && Math.abs(e) <= t;
    }
    function O(e, t) {
      var n,
        r = (n = o("WAWebHatchJsonReaders")).readObject(e, "coordinate"),
        a = n.readNumber(r, "latitude"),
        i = n.readNumber(r, "longitude"),
        l = n.readString(e, "kind") === "rich_place",
        s = W(n.readString(e, l ? "name" : "title"));
      return a == null || i == null || s == null
        ? null
        : {
            category: l
              ? W(o("WAWebHatchJsonReaders").readString(e, "category"))
              : null,
            description: W(
              o("WAWebHatchJsonReaders").readString(
                e,
                l ? "description" : "subtitle",
              ),
            ),
            imageUrl: B(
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
    function B(e, t) {
      var n;
      return e != null &&
        o("WAWebHatchJarvisMedia").isHatchJarvisMediaUrl(e) &&
        ((n = t.get(e)) == null ? void 0 : n.url) === e
        ? e
        : null;
    }
    function W(e) {
      return b(
        e != null
          ? o("WAWebHatchJarvisMarkdownText").getPlainTextFromJarvisMarkdown(e)
          : null,
      );
    }
    function q(e, t) {
      var n = o("WALinkify").findLinks(t);
      return n.length === 1 && n[0].url === e;
    }
    function U(e) {
      var t = o("WAWebHatchJsonReaders").readObjects(e, "items"),
        n = t.map(z).filter(Boolean);
      return n.length === 0
        ? null
        : {
            moreRows: H(
              t,
              o("WAWebHatchJsonReaders").readObjects(e, "more_items"),
              n,
            ),
            rows: n,
            subtitle: b(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
            title: b(o("WAWebHatchJsonReaders").readString(e, "title")),
          };
    }
    function V(e) {
      return e.flatMap(function (e) {
        var t = b(o("WAWebHatchJsonReaders").readString(e, "label"));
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
    function H(e, t, n) {
      if (
        [].concat(e, t).some(function (e) {
          return o("WAWebHatchJsonReaders").readString(e, "type") === "file";
        })
      )
        return [];
      var r = new Set(n.map(G));
      return t
        .slice(0, Math.max(0, u - e.length))
        .map(z)
        .filter(Boolean)
        .filter(function (e) {
          var t = G(e),
            n = !r.has(t);
          return (r.add(t), n);
        });
    }
    function G(e) {
      return JSON.stringify(e.flight != null ? [C(e), e.flight] : e);
    }
    function z(e) {
      var t = b(o("WAWebHatchJsonReaders").readString(e, "title"));
      if (t == null) return null;
      var n = o("WAWebHatchJsonReaders").readString(e, "type"),
        r = o("WAWebHatchJsonReaders").readObject(e, "data");
      return {
        body: b(o("WAWebHatchJsonReaders").readString(e, "subtitle")),
        flight:
          n === "flight"
            ? X(o("WAWebHatchJsonReaders").readObject(r, "flight_data"))
            : null,
        imageUrl: Q(o("WAWebHatchJsonReaders").readString(e, "image_url")),
        linkUrl: j(n, r),
        metaText: b(o("WAWebHatchJsonReaders").readString(e, "tertiary_title")),
        replyText:
          n === "send_message"
            ? b(o("WAWebHatchJsonReaders").readString(r, "text"))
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
            airline: b(o("WAWebHatchJsonReaders").readString(e, "airline")),
            bookingMessage: b(
              o("WAWebHatchJsonReaders").readString(e, "response_message"),
            ),
            bookingTitle: b(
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
                  arriveTime: b(
                    o("WAWebHatchJsonReaders").readString(
                      o("WAWebHatchJsonReaders").readObject(e, "arrive"),
                      "short_timestamp_string",
                    ),
                  ),
                  cabin: ne(e)
                    ? null
                    : b(o("WAWebHatchJsonReaders").readString(e, "cabin")),
                  departTime: b(
                    o("WAWebHatchJsonReaders").readString(
                      o("WAWebHatchJsonReaders").readObject(e, "depart"),
                      "short_timestamp_string",
                    ),
                  ),
                  duration: b(
                    o("WAWebHatchJsonReaders").readString(e, "duration"),
                  ),
                  fareBrand: b(
                    o("WAWebHatchJsonReaders").readString(e, "fare_brand"),
                  ),
                  from: b(o("WAWebHatchJsonReaders").readString(e, "from")),
                  hasMixedCabins: ne(e),
                  stops: o("WAWebHatchJsonReaders").readNumber(e, "stops"),
                  to: b(o("WAWebHatchJsonReaders").readString(e, "to")),
                };
              }),
            price: b(o("WAWebHatchJsonReaders").readString(e, "price")),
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
          return b(o("WAWebHatchJsonReaders").readString(e, "fare_brand"));
        }),
        r = ee(t, function (e) {
          return ne(e)
            ? null
            : b(o("WAWebHatchJsonReaders").readString(e, "cabin"));
        }),
        a = te(t),
        i = b(o("WAWebHatchJsonReaders").readString(e, "price"));
      return n == null && r == null && !a && i == null
        ? null
        : babelHelpers.extends({}, Z(e), {
            brand: n,
            cabin: r,
            hasMixedCabins: a,
            id: b(o("WAWebHatchJsonReaders").readString(e, "id")),
            message: b(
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
        changePenalty: b(t.readString(e, "change_penalty")),
        changePenaltyStatus: b(t.readString(e, "change_penalty_status")),
        checkedBags: t.readNumber(n, "checked"),
        isChangeable: oe(t.readString(e, "changeable")),
        isRefundable: oe(t.readString(e, "refundable")),
        refundPenalty: b(t.readString(e, "refund_penalty")),
        refundPenaltyStatus: b(t.readString(e, "refund_penalty_status")),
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
            return b(o("WAWebHatchJsonReaders").readString(e, "cabin"));
          })
          .filter(Boolean),
      );
      return e.some(ne) || t.size > 1;
    }
    function ne(e) {
      return o("WAWebHatchJsonReaders").readBool(e, "cabin_varies") === !0;
    }
    function re(e) {
      var t = b(o("WAWebHatchJsonReaders").readString(e, "price"));
      return t != null
        ? {
            price: t,
            type: b(o("WAWebHatchJsonReaders").readString(e, "type")),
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
                          : e === "stopped"
                            ? "STOPPED"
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
    ((l.hatchJarvisSoleFlight = y),
      (l.hatchJarvisListRowTitle = C),
      (l.text = b),
      (l.connectorCard = v),
      (l.connectorCardForRow = S),
      (l.secureCredential = R),
      (l.spaceCard = L),
      (l.letter = E),
      (l.browserTask = T),
      (l.productCards = D),
      (l.siteName = $),
      (l.linkCard = P),
      (l.localMap = N),
      (l.pairingLauncher = M),
      (l.list = U),
      (l.actionButtons = V));
  },
  98,
);
