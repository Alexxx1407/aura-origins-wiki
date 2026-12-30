# Destruction and debris

[Wiki home](README.md) · [Combat and copying](Combat-and-copying.md) · [Impact settings](Audio-and-settings.md)

A wall can stop a shot, break under a direct launch or give way a moment later when the supports fail. The direction of your hit matters as much as the opening you leave behind.

## Try a strike in open space

1. Ask where the server allows terrain damage. For a clear example, try **Skyfall Discharge** with level **6.0 Lightning** on exposed masonry in Full mode. Leave open sky above the target.
2. Stand off to one side. Watch the central hollow and the branches that reach other clear surfaces. Those branches share one limit on how much they can dig.
3. Give the ground a moment. Stone can fly out on the first hit. A nearby wall or roof can then shed more pieces over several ticks if it has lost support.

![Lightning branches across the surface of an open stone platform](images/340/lightning.png)

Cover and barriers still matter. In a crowd, the first eleven simultaneous Skyfall casts resolve immediately. Further casts can arrive one or two ticks later. Wait for the last impact before crossing the crater.

## Break through a wall

A straight launch into glass or another weak surface can carry someone through several layers. Every layer takes away momentum. A glancing hit against a strong wall tends to stop the launch sooner. A downward hit spreads out across the floor.

For a smaller opening, activate your ability, charge a **melee weapon to at least 65%** and hit glass, foliage or a breakable facility door. You can chip the surface you actually reach. A person or shield in the way takes the hit first. [Firearms](Arsenal.md) keep their own ballistic rules.

## Dodge falling debris

**Large moving chunks can hit you.** Move out of their path, even if you have turned down particles. The angle, relative speed, volume and material affect the hit. Metal and stone can carry a heavy load. Glass can break on impact. Defenses, shields and PvP rules still apply.

If something pins you against a solid floor, **crouch** to shed the load. You can also move clear, jump out or use enough active Power to throw it off. A block lying still beside you is safe. Small chips, dust and shockwaves are visual effects.

Since **3.4.1**, blocks and small fragments normally remain for **100 ticks after landing**, about five seconds at normal speed. Time in flight is separate. Chips settle flat and fade. Large chunks shrink toward the floor in the last 14 ticks unless reduced motion is on. Pieces can clear early if a repair fills the space, the floor disappears, the area unloads or a fresh impact needs room at the debris limit.

## Read the marks

Follow the edges of an impact to see its direction. A mark disappears when that surface changes. Fragments take their texture from the struck material. See [three strikes on the same stone](Field-guide.md#three-strikes-on-stone).

These patterns appear on eligible hits. Copying a technique can carry over its impact pattern. The ability family alone does not grant permission to break a block. **Healing, Regeneration, Invisibility, Illumination and Flash Forward** keep their utility roles.

| Ability | What to watch for |
| --- | --- |
| Needles | Pinpricks and narrow, shallow jets of fine slivers |
| Stone Skin | A compact crush mark with heavy grit kicked out to either side |
| Explosion | An uneven expanding rim and a blast of broad plates |
| Energy Discharge | Parallel cuts with splinters traveling along the shot |
| Barrier | A boundary with plates spreading from the center like spokes |
| Aura Manipulation | Opposing sheets of stone around the sweep or crossing lines |
| Time Manipulation | A sharp shear and fragments that hesitate before falling |
| Telekinesis | Lifted grit that hangs briefly above the contact |
| Lightning | Jagged branches and splinters along three diverging paths |
| Predator | Low, tight claw marks with three lanes of splinters |
| Flame Claw | Long slashes with rising, warm cinders |
| Minefield | A raised ring that throws gravel high in successive bursts |
| Channel Master | Thin, bright shards fanning from several spokes |
| Speed | A low, tapering wake with grit skimming forward |
| Whirlwind | Curled chips spiraling around a winding trail |
| Phase Shift | Paired fractures sending plates to opposite sides |
| Conjure: Vines | Coils and curved fragments spreading along root lines |
| Hydrofreeze | A sharp channel or frozen burst with pointed shards |
| Particles | Fine, widely scattered slivers |
| Blademaster | A straight shear and a wide fan of flat chips |
| Botanist | Branching roots that lift short, steep sprays of splinters |
| Demolition | Broken faults with dense grit that falls back quickly |
| Arachnid | A fine radial pattern with long, low slivers |
| Lightning Master | A five-way electrical spray with taller pointed shards |
| Pure Gravity | Fragments drawn inward before a heavy drop |
| Energy Dominion | An elongated pressure front with crystal-shaped chips |
| Varrier | Faceted edges and pointed fragments radiating in five directions |
| Hurricane | A broad vortex carrying splinters opposite to Whirlwind |
| Dominion | A compact inward pull on the original material |
| Demonic Claw | A deeper rake and a steep twisting cinder spray |
| Crescent Slash | A curved cutting wake carrying a broad arc of curled chips |

## When the city rebuilds

Crews work in server daylight, by default from tick **0** up to **12000**. Damage at night waits in the queue. Workers travel to the site, rebuild lower sections first and pause at sunset. They can resume after a restart. Give them a clear approach and move out of damaged doorways. Resting debris will not hold them up.

Crews restore recorded block states, including door pairs and orientation. A later edit cancels the repair at that spot. Occupied or hazardous cells have to wait. Containers and essential infrastructure are protected. Arenas with their own reset rules keep them.

Outside city lots, restoration has its own switch and minimum delay. The default **2,400 ticks** is two minutes at normal game speed. Reaching that delay does not guarantee a worker is already at your site.

## Check the settings

- **Players** can open **Impact effects and camera → More options → Rubble & sound**. Local fragment and camera preferences do not disable dangerous debris.
- **Server operators** can open **Terrain & crews** to review destruction, crushing, physical debris and restoration. New configurations default to Full damage and daytime rebuilding. Limited mode normally permits four edits per cast, with some special cases. Existing preferences take priority after an upgrade.

For a file change, stop the server and back up the world and settings together. Check the world's `serverconfig/auraorigins.toml` first. When present it overrides `config/auraorigins.toml`. In the existing `[gameplay]` table, review `terrainMode`, `cityRepairCrew` and `restoreTerrain` before restarting. Match the mod version on server and clients for debris synchronization.
