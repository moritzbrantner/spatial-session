import { describe, expect, it } from "vitest";
import { toNearbyError } from "../src/expo/nearbyError.js";

const stack = "\n\tat com.google.android.gms.internal.nearby.zzdo.setFailedResult(zzdo.java:1)\n";

describe("toNearbyError", () => {
  it("tells the user to turn on the radios when Bluetooth is off", () => {
    const native = new Error(
      `com.google.android.gms.common.api.ApiException: 8007: STATUS_RADIO_ERROR${stack}`,
    );
    const error = toNearbyError(native);
    expect(error.message).toBe(
      "Nearby devices could not be reached by radio. Turn on Bluetooth and Wi-Fi, then try again. (8007: STATUS_RADIO_ERROR)",
    );
    expect(error.cause).toBe(native);
  });

  it("drops the exception class and stack trace from other failures", () => {
    expect(
      toNearbyError(
        new Error(
          `com.google.android.gms.common.api.ApiException: 8036: MISSING_PERMISSION_ACCESS_FINE_LOCATION${stack}`,
        ),
      ).message,
    ).toBe("8036: MISSING_PERMISSION_ACCESS_FINE_LOCATION");
  });

  it("keeps a plain message unchanged", () => {
    expect(toNearbyError("Peer is gone").message).toBe("Peer is gone");
  });
});
