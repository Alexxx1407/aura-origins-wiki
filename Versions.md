# Update guide

[Wiki home](README.md) · [Getting started](Getting-started.md)

Returning to Wellston? Start with the changes since your last visit. The guide covers Minecraft Java 1.21.1 on NeoForge and Fabric through **3.4.1**. Check [available files by loader](https://www.curseforge.com/minecraft/mc-mods/aura-origins/files/all) before changing versions. Back up your world and settings, then match the server and every client.

## 3.4.1 · Settling Debris and Smoother Blood Pools

- **Five seconds on the ground.** A chunk that spends two seconds in flight still gets about five seconds after landing at normal speed. Small fragments settle flat and fade. Large chunks shrink toward the floor unless reduced motion is enabled. Repairs, missing support, unloading or pressure on the debris limit can clear pieces early. [See which pieces can hurt you](Destruction.md#dodge-falling-debris).
- **Smoother pool edges.** Fresh drops blend into the edge of a spreading blood pool. Time corrections and camera movement cause fewer visible jumps. Blood loss and volume stay the same. [Adjust injury detail](Audio-and-settings.md#reduce-or-disable-graphic-effects) on your own client.
- **Safer impacts and repairs.** Terrain checks account for chunks still loading, expired launches and changes of dimension. City workers can approach around bystanders. Authorized faction repairs can finish recorded work even after combat terrain damage is turned off.
- **World and chamber loading.** Wellston prepares navigation and common injury handling earlier, which can add some world loading time. Chamber preparation checks for players both when reserving a room and before making each batch of changes.

## 3.4.0 · Destruction and Impact

[Read a strike](Destruction.md), spot a support failure and dodge flying masonry. Moving blocks can pin a character against a surface. Crouch or get clear. Crews work by daylight and preserve later edits. New settings favor Full terrain damage. Existing settings survive the update.

The 36 families retain their roles. [Compare three impacts](Field-guide.md#three-strikes-on-stone) on the same stone or look up [31 impact patterns](Destruction.md#read-the-marks). World Boss rooms open after the chamber and exit are ready. Simultaneous Skyfall casts can resolve a few ticks apart.

## 3.3.6 · Ability Refinement and True Amplification

Amplifiers multiply actual level by **1.5** for the dose. Level 5.8 temporarily reaches 8.7. A dose cannot stack with itself or grant permanent progress. See [original techniques and Tempo](Abilities.md) before switching your moves.

Standard Variant Totems became twice as likely, named Signature Totems three times as likely and rare Luck Totems 50% more likely. [Check current raid and boss rates](Parties-and-raids.md#compare-rewards-before-entering).

## 3.3.3 to 3.3.5 · Choices and controls

- **3.3.5** · [Luck and rolls](Progression.md). Timed 2× Luck lasts 30 online minutes. A 4× or 10× charge covers the first eligible result only, including its variant. Ability and mutation batches can contain up to ten results.
- **3.3.4** · [Minimal interface](Audio-and-settings.md#choose-a-theme-and-scale). Switch themes, adjust fonts separately from panels and search settings with Ctrl + F. Proscenium stays the default.
- **3.3.3** · Hold **Keep current** for 0.85 seconds. A better level or potential triggers a warning before you discard the offer. Other characters' blood readings and NPC skill announcements no longer appear in combat.

## 3.3.2 · Ability Variants and Signature Collection

[Inspect 560 entries](Abilities.md) across the same 36 families. Each has its Original and ten rollable variants. There are also 164 individual NPC signatures. A Variant Totem changes the variant on your natural family. A named Signature Totem requires the matching natural ability.

[Raids](Parties-and-raids.md) rotate through 150 layouts per trial. Use cover and watch what guards can hear. The shared raid wait is five seconds. [Weapon holsters](Arsenal.md) support a gun and a melee weapon, with a choice wheel when both are equipped. Skill prestige, 40 weapon titles and the 55-firearm selection give returning players new goals. Find housing under **Journal → Home**.

## 3.3.0 and 3.3.1 · Blood, impact and holsters

- **3.3.1** · Bullet entries, exits and glancing marks follow the struck body region. The [Arsenal](Arsenal.md) has separate firearm and melee holsters.
- **3.3.0** · [Injuries](Combat-and-copying.md) distinguish 20 sites across six regions. First awakenings now use the standard Ability Totem odds.

## 3.2.5 to 3.2.8 · Your story and skills

- **3.2.8** · Track Gun, Weapon and Ability mastery under Character → Skills. Buy ammunition by caliber, repair with service kits or restart personal objectives with a Fresh Start Totem.
- **3.2.7** · A texture metadata cleanup kept the 3.2.6 gameplay and saves intact.
- **3.2.6** · Hold left-click and release to charge a strike. Daily and weekly goals follow the Minecraft calendar.
- **3.2.5** · [Your Journey](Wellston.md#start-your-storyline) opens seven optional chapters. Faction stories offer 18 more. [District Patrol](Factions.md#detention-and-rescue) handles detention and rescue.

## Residents and housing in 3.2.0 and 3.2.1

[Right-click conversations](Wellston.md#talk-to-a-resident) reflect friendships, rivalries, trust and shared memories. The changes to faces, hair, clothes, furniture and paths through homes remain. If you played the earlier preview, the phone and romance menus are gone. Use the Atelier for outfits and **Journal → Home** for property management.

## 3.1.0 to 3.1.5 · Royal Fortune, firearms and melee

- **3.1.5** · [Charged attacks](Arsenal.md#draw-switch-and-attack) use the Attack button. Tap to strike quickly or hold and release for a heavy blow.
- **3.1.4** · Cinematic and Wide angle cameras keep both fighters in view during paired finishers. The camera checks nearby walls and bystanders.
- **3.1.3** · Weapon drops go to an open inventory slot. Drag one into a holster to equip it. The [Arsenal guide](Arsenal.md) explains the current two-slot system.
- **3.1.2** · First-person punches keep the off hand steady.

- **3.1.1** · Illustrated cabinets and spectator reactions arrived at Royal Fortune. [Install the matching TaCZ dependency](Getting-started.md#install-on-minecraft-java-1211) for the firearm system on server and clients.
- **3.1.0** · [Royal Fortune](Wellston.md#play-at-royal-fortune) introduced 24 simulated casino games, VIP ranks and a token boutique. Play uses in-game credits.

## 3.0.0 to 3.0.5 · Final Impact and the city

- **3.0.5** · [Game Master](Game-Master.md) added event teams, wall damage and repairs. Successful finishers are lethal where allowed.
- **3.0.4** · Minefield, Hydrofreeze, Botanist, Particles and Lightning received individual refinements. Check the [ability directory](Abilities.md).
- **3.0.3** · City residents follow shifts, breaks and shop hours. Medical staff and patrols work overnight.
- **3.0.2** · [Divine mutations](Progression.md) adapt to your active power.
- **3.0.1** · Paired finisher animations and an impact timeline let you preview both sides of a move.
- **3.0.0** · [Final Impact](Combat-and-copying.md#wounds-knockdowns-and-finishers) added contextual finishing prompts and a preview library under Progression.

[Original 1.1 release archive](Release-1.1.md)
