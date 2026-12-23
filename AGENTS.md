# spatial-session

Shared room coordinates and live device poses for Expo and React Native. Experimental.

## Boundaries

- `src/*.ts` is the core: sessions, calibration, poses, clock offsets. It imports nothing from Expo or React Native and is tested with the in-memory transport in `src/testing`.
- `src/expo` adapts `expo-nearby-connections` and `munim-xr`. Platform behaviour stays there.
- Poses are exchanged in room coordinates. Stale and duplicate poses are rejected by stream ID and sequence number.
- Not in scope: UWB, automatic merging of room maps, a general multiplayer engine.

## Checks

`bun run verify`. The native adapters need a development build on real phones; they do not run in Expo Go, and the tests here do not cover them.
