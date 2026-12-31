const HINTS: Record<string, string> = {
  "8007":
    "Nearby devices could not be reached by radio. Turn on Bluetooth and Wi-Fi, then try again.",
};

/**
 * Native rejections arrive as the exception class, a status code and the whole Java stack trace in
 * one message. Keep the part a person can act on.
 */
export function toNearbyError(error: unknown): Error {
  const raw = error instanceof Error ? error.message : String(error);
  const summary = (raw.split("\n")[0] ?? "").trim().replace(/^(?:[\w$]+\.)+[\w$]+: /, "");
  const code = /^(\d{4,5}): /.exec(summary)?.[1];
  const hint = code === undefined ? undefined : HINTS[code];
  return new Error(hint === undefined ? summary : `${hint} (${summary})`, { cause: error });
}
