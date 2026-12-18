__d(
  "WAWebBizProfileFieldsPayload",
  [],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.currentValues,
        n = e.selectedLocation,
        r = u(e.originalValues, t),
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
        var l = d(e);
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
          (o.website = c(t).map(function (e) {
            return { url: e };
          })),
        o
      );
    }
    function s(e) {
      var t = e.currentValues,
        n = e.selectedLocation,
        r = u(e.originalValues, t),
        o = {};
      if (
        (r.description &&
          (o.description =
            t.description == null || t.description === ""
              ? null
              : t.description),
        r.email &&
          (o.email = t.email == null || t.email === "" ? null : t.email),
        r.address &&
          (o.address =
            t.address == null || t.address === "" ? null : t.address),
        r.priceTier && (o.price_tier = m(t.priceTier)),
        n != null && ((o.latitude = n.latitude), (o.longitude = n.longitude)),
        r.websites && (o.websites = c(t)),
        r.serviceArea)
      ) {
        var a = d(e);
        o.service_areas = [
          {
            radius_meters: a.radius,
            center_latitude: a.latitude,
            center_longitude: a.longitude,
            description: a.description,
          },
        ];
      }
      return o;
    }
    function u(e, t) {
      return {
        address: e.address !== t.address,
        description: e.description !== t.description,
        email: e.email !== t.email,
        priceTier: e.priceTier !== t.priceTier,
        serviceArea:
          e.serviceAreaRadius !== t.serviceAreaRadius ||
          e.locationNotes !== t.locationNotes,
        websites:
          e.primaryWebsite !== t.primaryWebsite ||
          e.secondaryWebsite !== t.secondaryWebsite,
      };
    }
    function c(e) {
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
    function d(e) {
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
    function m(e) {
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
    ((l.buildLegacyProfileFieldsUpdate = e),
      (l.buildGraphQLProfileFieldsUpdate = s));
  },
  98,
);
