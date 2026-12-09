__d(
  "MWCMBulkInvitePermissions",
  ["I64", "LSCommunityBitOffset", "LSThreadBitOffset"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (n, r) {
        if (!r) return !1;
        var t =
            o("LSCommunityBitOffset").has(57, r) ||
            o("LSCommunityBitOffset").has(45, r),
          a =
            r != null && r.fbGroupType
              ? (e || (e = o("I64"))).to_int32(
                  r == null ? void 0 : r.fbGroupType,
                )
              : null;
        return n
          ? t && a !== 3 && o("LSThreadBitOffset").has(108, n)
          : t && a !== 3;
      };
    l.canCopyInviteLink = s;
  },
  98,
);
