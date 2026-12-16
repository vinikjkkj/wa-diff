__d(
  "WAWebVoipVideoEffectsShaders",
  ["WAWebVoipBackgroundSegmentationSize"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e =
        "#version 300 es\nout vec2 v_uv;\nvoid main() {\n  vec2 uv = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));\n  v_uv = uv;\n  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);\n}",
      s =
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform sampler2D u_frame;\nuniform vec2 u_inputSize;\nuniform vec2 u_contentOffset;\nuniform vec2 u_contentSize;\n\nvoid main() {\n  vec2 content = clamp(\n    v_uv * u_inputSize - u_contentOffset,\n    vec2(0.5),\n    u_contentSize - 0.5);\n  vec2 uv = content / u_contentSize;\n  vec2 o = 0.25 / u_contentSize;\n  vec3 rgb = 0.25 * (\n    texture(u_frame, uv + vec2(-o.x, -o.y)).rgb +\n    texture(u_frame, uv + vec2(o.x, -o.y)).rgb +\n    texture(u_frame, uv + vec2(-o.x, o.y)).rgb +\n    texture(u_frame, uv + vec2(o.x, o.y)).rgb);\n  float y = dot(rgb, vec3(0.299, 0.587, 0.114));\n  outColor = vec4(y, (rgb.b - y) / 1.772 + 0.5, (rgb.r - y) / 1.402 + 0.5, 1.0);\n}",
      u =
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform sampler2D u_frame;\nuniform vec2 u_inputSize;\nuniform vec2 u_contentOffset;\nuniform vec2 u_contentSize;\nuniform int u_taps;\n\nvoid main() {\n  vec2 content = clamp(\n    v_uv * u_inputSize - u_contentOffset,\n    vec2(0.5),\n    u_contentSize - 0.5);\n  vec2 frameSize = vec2(textureSize(u_frame, 0));\n  vec2 middle = content / u_contentSize * frameSize;\n  // A middle on a texel's edge is a tie, which the 0.01 breaks the same way\n  // whatever a GPU's rounding makes of v_uv there.\n  vec2 first = floor(middle - float(u_taps) + 0.51) + 1.0;\n  vec3 sum = vec3(0.0);\n  for (int row = 0; row < " +
        o("WAWebVoipBackgroundSegmentationSize").MAX_MODEL_INPUT_BOX_TAPS +
        "; row++) {\n    if (row >= u_taps) {\n      break;\n    }\n    for (int column = 0; column < " +
        o("WAWebVoipBackgroundSegmentationSize").MAX_MODEL_INPUT_BOX_TAPS +
        "; column++) {\n      if (column >= u_taps) {\n        break;\n      }\n      vec2 corner = first + 2.0 * vec2(column, row);\n      sum += textureLod(u_frame, corner / frameSize, 0.0).rgb;\n    }\n  }\n  vec3 rgb = sum / float(u_taps * u_taps);\n  float y = dot(rgb, vec3(0.299, 0.587, 0.114));\n  outColor = vec4(y, (rgb.b - y) / 1.772 + 0.5, (rgb.r - y) / 1.402 + 0.5, 1.0);\n}",
      c =
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform highp sampler2D u_personMask;\n\nfloat fetchMask(ivec2 p, ivec2 maxP) {\n  return texelFetch(u_personMask, clamp(p, ivec2(0), maxP), 0).r;\n}\n\nvoid main() {\n  ivec2 size = textureSize(u_personMask, 0);\n  ivec2 maxP = size - 1;\n  vec2 pos = v_uv * vec2(size) - 0.5;\n  ivec2 p0 = ivec2(floor(pos));\n  vec2 f = fract(pos);\n  float top = mix(fetchMask(p0, maxP), fetchMask(p0 + ivec2(1, 0), maxP), f.x);\n  float bottom = mix(\n    fetchMask(p0 + ivec2(0, 1), maxP),\n    fetchMask(p0 + ivec2(1, 1), maxP),\n    f.x);\n  outColor = vec4(clamp(mix(top, bottom, f.y), 0.0, 1.0), 0.0, 0.0, 1.0);\n}";
    function d(e) {
      var t = e === "min" ? "1.0" : "0.0";
      return (
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform sampler2D u_mask;\nuniform vec2 u_offset;\n\nvoid main() {\n  float value = " +
        t +
        ";\n  for (int y = -1; y <= 1; y++) {\n    for (int x = -1; x <= 1; x++) {\n      vec2 tapUv = v_uv + vec2(float(x), float(y)) * u_offset;\n      value = " +
        e +
        "(value, texture(u_mask, tapUv).r);\n    }\n  }\n  outColor = vec4(value, 0.0, 0.0, 1.0);\n}"
      );
    }
    var m = d("min"),
      p = d("max"),
      _ =
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform sampler2D u_frame;\nuniform sampler2D u_mask;\nuniform vec2 u_frameTexelSize;\nuniform vec2 u_maskEdges;\n\nvec4 backgroundSample(vec2 uv) {\n  float person = smoothstep(u_maskEdges.x, u_maskEdges.y, texture(u_mask, uv).r);\n  float background = 1.0 - person;\n  return vec4(texture(u_frame, uv).rgb * background, background);\n}\n\nvoid main() {\n  vec2 o = u_frameTexelSize;\n  outColor = 0.25 * (\n    backgroundSample(v_uv + vec2(-o.x, -o.y)) +\n    backgroundSample(v_uv + vec2(o.x, -o.y)) +\n    backgroundSample(v_uv + vec2(-o.x, o.y)) +\n    backgroundSample(v_uv + vec2(o.x, o.y)));\n}",
      f = 6,
      g =
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform sampler2D u_source;\nuniform vec2 u_direction;\nuniform float u_offsets[" +
        f +
        "];\nuniform float u_weights[" +
        f +
        "];\n\nvoid main() {\n  vec4 sum = texture(u_source, v_uv) * u_weights[0];\n  for (int i = 1; i < " +
        f +
        "; i++) {\n    vec2 offset = u_direction * u_offsets[i];\n    sum += texture(u_source, v_uv + offset) * u_weights[i];\n    sum += texture(u_source, v_uv - offset) * u_weights[i];\n  }\n  outColor = sum;\n}",
      h =
        "\nuniform sampler2D u_frame;\nuniform sampler2D u_mask;\nuniform vec2 u_maskTexelSize;\nuniform vec2 u_maskEdges;\nuniform float u_rangeSharpness;\n\nfloat personAt(vec2 uv, vec3 center) {\n  float maskSum = 0.0;\n  float weightSum = 0.0;\n  for (int y = -1; y <= 1; y++) {\n    for (int x = -1; x <= 1; x++) {\n      vec2 sampleUv = uv + vec2(float(x), float(y)) * u_maskTexelSize;\n      vec3 guide = texture(u_frame, sampleUv).rgb - center;\n      float spatial = (x == 0 ? 1.0 : 0.6) * (y == 0 ? 1.0 : 0.6);\n      float weight = spatial * exp(-dot(guide, guide) * u_rangeSharpness);\n      maskSum += texture(u_mask, sampleUv).r * weight;\n      weightSum += weight;\n    }\n  }\n  return smoothstep(u_maskEdges.x, u_maskEdges.y, maskSum / weightSum);\n}",
      y =
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform sampler2D u_background;\nuniform sampler2D u_maskBounds;\n" +
        h +
        "\n\nvoid main() {\n  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);\n  vec2 bounds = texture(u_maskBounds, uv).rg;\n  if (bounds.g <= u_maskEdges.x) {\n    vec4 blurred = texture(u_background, uv);\n    vec3 background =\n      blurred.a > 0.001 ? blurred.rgb / blurred.a : texture(u_frame, uv).rgb;\n    outColor = vec4(background, 1.0);\n    return;\n  }\n  // For MASK_EDGES [0.33, 1.0], smoothstep(0.33, 1.0, 0.992) > 0.9995, which\n  // rounds to 0 difference in 8-bit RGBA while keeping solid-interior tiles on\n  // the fast path even when R8 mask values sit 1-2 LSBs below 1.0.\n  if (bounds.r >= u_maskEdges.y - 0.008) {\n    outColor = vec4(texture(u_frame, uv).rgb, 1.0);\n    return;\n  }\n  vec3 center = texture(u_frame, uv).rgb;\n  float person = personAt(uv, center);\n  vec4 blurred = texture(u_background, uv);\n  vec3 background = blurred.a > 0.001 ? blurred.rgb / blurred.a : center;\n  outColor = vec4(mix(background, center, person), 1.0);\n}",
      C =
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform sampler2D u_image;\nuniform sampler2D u_maskBounds;\nuniform vec2 u_imageScale;\n" +
        h +
        "\n\nvoid main() {\n  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);\n  vec2 imageUv = (uv - 0.5) * u_imageScale + 0.5;\n  vec2 imageDx = dFdx(imageUv);\n  vec2 imageDy = dFdy(imageUv);\n  vec2 bounds = texture(u_maskBounds, uv).rg;\n  if (bounds.g <= u_maskEdges.x) {\n    outColor = vec4(textureGrad(u_image, imageUv, imageDx, imageDy).rgb, 1.0);\n    return;\n  }\n  if (bounds.r >= u_maskEdges.y) {\n    outColor = vec4(texture(u_frame, uv).rgb, 1.0);\n    return;\n  }\n  vec3 center = texture(u_frame, uv).rgb;\n  float person = personAt(uv, center);\n  vec3 background = textureGrad(u_image, imageUv, imageDx, imageDy).rgb;\n  outColor = vec4(mix(background, center, person), 1.0);\n}",
      b =
        "#version 300 es\nprecision highp float;\nout vec4 outColor;\nuniform sampler2D u_mask;\nuniform vec2 u_maskTexelSize;\nuniform vec2 u_tileSize;\n\nvoid main() {\n  int srcW = textureSize(u_mask, 0).x;\n  int tx = int(gl_FragCoord.x);\n  int sy = int(gl_FragCoord.y);\n  float uMin = float(tx) / u_tileSize.x - u_maskTexelSize.x;\n  float uMax = float(tx + 1) / u_tileSize.x + u_maskTexelSize.x;\n  int xStart = clamp(int(floor(uMin * float(srcW) - 0.5)), 0, srcW - 1);\n  int xEnd = clamp(int(floor(uMax * float(srcW) - 0.5)) + 1, 0, srcW - 1);\n  float minVal = 1.0;\n  float maxVal = 0.0;\n  for (int x = xStart; x <= xEnd; x++) {\n    float s = texelFetch(u_mask, ivec2(x, sy), 0).r;\n    minVal = min(minVal, s);\n    maxVal = max(maxVal, s);\n  }\n  outColor = vec4(minVal, maxVal, 0.0, 1.0);\n}",
      v =
        "#version 300 es\nprecision highp float;\nout vec4 outColor;\nuniform sampler2D u_boundsH;\nuniform vec2 u_maskTexelSize;\nuniform vec2 u_tileSize;\n\nvoid main() {\n  int srcH = textureSize(u_boundsH, 0).y;\n  int tx = int(gl_FragCoord.x);\n  int ty = int(gl_FragCoord.y);\n  float vMin = float(ty) / u_tileSize.y - u_maskTexelSize.y;\n  float vMax = float(ty + 1) / u_tileSize.y + u_maskTexelSize.y;\n  int yStart = clamp(int(floor(vMin * float(srcH) - 0.5)), 0, srcH - 1);\n  int yEnd = clamp(int(floor(vMax * float(srcH) - 0.5)) + 1, 0, srcH - 1);\n  float minVal = 1.0;\n  float maxVal = 0.0;\n  for (int y = yStart; y <= yEnd; y++) {\n    vec2 s = texelFetch(u_boundsH, ivec2(tx, y), 0).rg;\n    minVal = min(minVal, s.r);\n    maxVal = max(maxVal, s.g);\n  }\n  outColor = vec4(minVal, maxVal, 0.0, 1.0);\n}",
      S =
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform sampler2D u_image;\nuniform vec2 u_imageScale;\n\nvoid main() {\n  outColor = vec4(texture(u_image, (v_uv - 0.5) * u_imageScale + 0.5).rgb, 1.0);\n}",
      R =
        "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nout vec4 outColor;\nuniform sampler2D u_image;\n\nvoid main() {\n  outColor = texture(u_image, v_uv);\n}";
    ((l.FULLSCREEN_VERTEX_SHADER = e),
      (l.MODEL_INPUT_FRAGMENT_SHADER = s),
      (l.MODEL_INPUT_BOX_FRAGMENT_SHADER = u),
      (l.MASK_UPDATE_FRAGMENT_SHADER = c),
      (l.MASK_ERODE_FRAGMENT_SHADER = m),
      (l.MASK_DILATE_FRAGMENT_SHADER = p),
      (l.BACKGROUND_DOWNSAMPLE_FRAGMENT_SHADER = _),
      (l.GAUSSIAN_TAP_COUNT = f),
      (l.GAUSSIAN_BLUR_FRAGMENT_SHADER = g),
      (l.COMPOSITE_FRAGMENT_SHADER = y),
      (l.IMAGE_COMPOSITE_FRAGMENT_SHADER = C),
      (l.MASK_TILE_BOUNDS_H_FRAGMENT_SHADER = b),
      (l.MASK_TILE_BOUNDS_V_FRAGMENT_SHADER = v),
      (l.IMAGE_COVER_FRAGMENT_SHADER = S),
      (l.IMAGE_SHRINK_FRAGMENT_SHADER = R));
  },
  98,
);
