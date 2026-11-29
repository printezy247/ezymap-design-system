# Golden mascot landing-page handoff

The golden mascot is a landing-page visual. Keep the main site's video hero in place. The current reference hero uses `MarketingLoop` with `/ezymap-hero-revised.mp4` and should remain the primary main-site hero treatment.

## Preview files

- [Interactive mascot preview](../preview-mascot.html)
- [Experience preview](./showcase.html)
- [OBJ and MTL viewer](../assets/3d/preview.html)
- Model source at `assets/3d/mascot.glb`
- Poster fallback at `assets/3d/mascot-poster.webp`

## Landing-page placement

Use the mascot as a visual anchor beside the landing-page headline. Keep the copy and the primary action in the first column. Let the mascot occupy the second column inside a bounded stage with `overflow: hidden`.

### Desktop

- Use a two-column grid with `minmax(0, 0.85fr) minmax(0, 1.15fr)`.
- Give the stage a minimum height of `560px` and a maximum height near `700px`.
- Position the mascot around the visual center with the feet close to the lower safe area.
- Keep the head and wordmark below the top chrome. Leave about `12%` top breathing room.
- Add a soft green halo, a thin gold orbit and one live status pill. Keep these behind the mascot.
- Use a stage border radius between `24px` and `32px`.
- Keep the model close enough to read the face and held EzyMap mark without clipping the feet.

### Mobile portrait

- Collapse to one column with the copy first and the mascot stage second.
- Use a stage aspect ratio near `4 / 5` with a minimum height of `390px`.
- Keep the model at `70%` to `82%` of the stage height. The feet can sit just above the lower edge.
- Reduce decorative orbit scale and remove secondary floating labels when the viewport is below `640px`.
- Keep the motion control and primary CTA above the stage so they stay within the first scroll.
- Preserve a poster image when WebGL is unavailable. The poster should keep the same framing as the model.

## Motion recipe

The preview uses a slow Y-axis turn and a small vertical float. The motion should feel like a display object, with no fast camera movement.

```js
if (mascot && motionOn) {
  mascot.rotation.y = elapsed * 0.22;
  mascot.position.y = baseY + Math.sin(elapsed * 1.2) * 0.035;
}
```

Use `prefers-reduced-motion` to pause the loop. Keep the model in a clean forward-facing pose when paused. Pointer movement can add a small head or camera response, capped around four degrees.

The poster fallback uses a slower five-second float so the `file://` preview still feels alive. It must stop under reduced motion.

## Camera framing

After the GLB loads, compute its bounds and frame the camera from the model radius. The current preview uses a closer distance so the model reads as the hero object.

```js
const bounds = new THREE.Box3().setFromObject(mascot);
const size = bounds.getSize(new THREE.Vector3());
const center = bounds.getCenter(new THREE.Vector3());
const radius = Math.max(size.x, size.y, size.z) / 2;
controls.target.copy(center);
camera.position.copy(center).add(new THREE.Vector3(radius * 0.22, radius * 0.18, radius * 2.15));
```

Re-run the framing after a responsive resize. Keep the camera target near the chest and held mark rather than the floor so portrait crops remain expressive.

## Landing integration checklist

- Keep `/ezymap-hero-revised.mp4` as the main-site hero video.
- Add the mascot only to the landing-page visual stage or a later brand-story section.
- Load `mascot.glb` lazily after the first contentful paint.
- Keep `mascot-poster.webp` visible until the model is ready.
- Pause rendering when the stage is outside the viewport or the tab is hidden.
- Preserve keyboard focus, readable text and the reduced-motion pose.
- Test at `1440x900` and `390x844` before shipping.
