  uniform sampler2D tDiffuse;   // input color buffer (scene)
  uniform vec2 uResolution;     // viewport size in pixels
  uniform float uThreshold;     // brightness threshold
  uniform float uIntensity;     // bloom strength

  varying vec2 vUv;

  float luminance(vec3 c) {
    return dot(c, vec3(0.2126, 0.7152, 0.0722));
  }

  void main() {
    vec4 baseColor = texture2D(tDiffuse, vUv);

    vec2 texel = 1.0 / uResolution;

    vec3 bloom = vec3(0.0);
    float totalWeight = 0.0;

    // simple 5x5 kernel around current pixel
    for (int x = -2; x <= 2; x++) {
      for (int y = -2; y <= 2; y++) {
        vec2 offset = vec2(float(x), float(y)) * texel;
        vec3 sampleColor = texture2D(tDiffuse, vUv + offset).rgb;

        float b = luminance(sampleColor);

        // only keep bright samples
        if (b > uThreshold) {
          // radial weight: closer samples contribute more
          float dist = length(offset);
          float weight = exp(-dist * 40.0); // tweak this for softness

          bloom += sampleColor * weight;
          totalWeight += weight;
        }
      }
    }

    if (totalWeight > 0.0) {
      bloom /= totalWeight;
    }

    vec3 finalColor = baseColor.rgb + bloom * uIntensity;
    gl_FragColor = vec4(finalColor, baseColor.a);
  }
