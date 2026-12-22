__d(
  "WAWebBizProfileFieldsPayload",
  [],
  function (t, n, r, o, a, i, l) {
    var e = { latitude: 0, longitude: 0 };
    function s(e) {
      var t = e.currentValues,
        n = e.selectedLocation,
        r = c(e.originalValues, t),
        o = {};
      if (
        (r.address &&
          (o.address =
            t.address == null || t.address === "" ? null : t.address),
        r.description)
      ) {
        var a,
          i = (a = t.description) == null ? void 0 : a.trim();
        o.description = i == null || i === "" ? null : i;
      }
      if (
        (r.email &&
          (o.email = t.email == null || t.email === "" ? null : t.email),
        r.priceTier &&
          (o.priceTier =
            t.priceTier == null || t.priceTier === "" ? null : t.priceTier),
        n != null && ((o.latitude = n.latitude), (o.longitude = n.longitude)),
        r.serviceArea)
      ) {
        var l = _(e);
        o.serviceAreas = [
          {
            radius: l.radius,
            latitude: l.latitude,
            longitude: l.longitude,
            areaDescription: l.description,
          },
        ];
      }
      return (
        r.websites &&
          (o.website = p(t).map(function (e) {
            return { url: e };
          })),
        o
      );
    }
    function u(e) {
      var t = e.currentValues,
        n = c(e.originalValues, t),
        r = {};
      if (n.description) {
        var o;
        r.description = (o = t.description) != null ? o : "";
      }
      if (n.email) {
        var a;
        r.email = (a = t.email) != null ? a : "";
      }
      if (n.address) {
        var i;
        r.address = (i = t.address) != null ? i : "";
      }
      n.priceTier && (r.price_tier = f(t.priceTier));
      var l = m(e, n.address);
      if (
        (l != null && ((r.latitude = l.latitude), (r.longitude = l.longitude)),
        n.websites && (r.websites = p(t)),
        n.serviceArea)
      ) {
        var s = _(e);
        r.service_areas = [
          {
            radius_meters: s.radius,
            center_latitude: s.latitude,
            center_longitude: s.longitude,
            description: s.description,
          },
        ];
      }
      return r;
    }
    function c(e, t) {
      return {
        address: d(e.address, t.address),
        description: d(e.description, t.description),
        email: d(e.email, t.email),
        priceTier: d(e.priceTier, t.priceTier),
        serviceArea:
          d(e.serviceAreaRadius, t.serviceAreaRadius) ||
          d(e.locationNotes, t.locationNotes),
        websites:
          d(e.primaryWebsite, t.primaryWebsite) ||
          d(e.secondaryWebsite, t.secondaryWebsite),
      };
    }
    function d(e, t) {
      return (e != null ? e : "") !== (t != null ? t : "");
    }
    function m(t, n) {
      var r,
        o = t.currentValues,
        a = t.selectedLocation;
      return ((r = o.address) != null ? r : "") !== "" ? a : n ? e : null;
    }
    function p(e) {
      var t = [];
      return (
        e.primaryWebsite != null &&
          e.primaryWebsite !== "" &&
          t.push(e.primaryWebsite),
        e.secondaryWebsite != null &&
          e.secondaryWebsite !== "" &&
          t.push(e.secondaryWebsite),
        t
      );
    }
    function _(e) {
      var t,
        n,
        r,
        o,
        a,
        i,
        l = e.currentValues,
        s = e.readFallbackCoordinates,
        u = e.selectedLocation;
      return {
        radius: Number(l.serviceAreaRadius) || 0,
        latitude:
          (t =
            (n = u == null ? void 0 : u.latitude) != null
              ? n
              : (r = s()) == null
                ? void 0
                : r.latitude) != null
            ? t
            : 0,
        longitude:
          (o =
            (a = u == null ? void 0 : u.longitude) != null
              ? a
              : (i = s()) == null
                ? void 0
                : i.longitude) != null
            ? o
            : 0,
        description: l.locationNotes,
      };
    }
    function f(e) {
      return e === "1"
        ? "BUDGET"
        : e === "2"
          ? "EVERYDAY"
          : e === "3"
            ? "PREMIUM"
            : e === "4"
              ? "LUXURY"
              : null;
    }
    ((l.buildLegacyProfileFieldsUpdate = s),
      (l.buildGraphQLProfileFieldsUpdate = u));
  },
  98,
);
