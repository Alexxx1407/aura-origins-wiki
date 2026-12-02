# Combat and copying

[Wiki home](README.md) · [Ability directory](Abilities.md)

Press **R** to activate your aura while moving. Once the server accepts the toggle, your aura appears and its activation cue plays. Aim with the crosshair and use one of your unlocked skills. Press **R** again to end the active state.

## Default combat controls

| Input | Action |
| --- | --- |
| **X**, **C**, **V**, **B**, **N** | Use one of the five main skill slots. Their roles depend on the ability. |
| **Shift + N** | Use the sixth slot, your signature. |
| **G** | Hold to guard. Release to lower your guard. |
| **J** | Commit to a Heavy Punch in your aim direction. |
| **H** | Open Ability Focus. A Lightning user can sense current, a healer can examine wounds, and copy users open their selection screen. |
| **K** | Open the menu. Under **Stats → Ability**, inspect each skill’s unlock, aura cost, cooldown and hold behavior. |

You can rebind these in Minecraft’s **Options → Controls → Key Binds**. Seventeen ability families also have a **Switch offensive / original techniques** control. Assign a key there and use it between casts. The [ability directory](Abilities.md#original-techniques) lists both sets.

## Aiming, charging and guard

**Hold for aim or power.** With ordinary Lightning or Time Manipulation, you can hold any of the six inputs while moving and aim until release. Lightning’s **Overcurrent Bolt** buys extra charge in stages. Holding **Electric Touch** lets you line up the melee strike. Particles and Minefield also spend extra aura to strengthen a held skill. Your skill panel shows which behavior applies.

**Read the space around a target.** Ordinary Lightning’s **Electrical Discharge** can arc to exposed enemies behind you. **Electric Touch** needs an enemy within fist reach. Barrier’s **Royal Barrier** intercepts incoming hits while allies can fire outward. A sufficiently powerful opponent can break the shell.

**Time a Heavy Punch.** Release your guard, face an opponent in melee range and press **J**. The punch can work with your aura off. On default settings it commits 24 guard stamina and starts a six-second cooldown, even on a miss. The attacker is protected during the wind-up and impact, then vulnerable during recovery. A defender can step out of the fist’s path.

## Aura Manipulation

Aura Manipulation builds a personal memory from nearby players and NPCs. A stored memory and an active copy occupy separate slots.

1. Activate your aura and press **H** near someone whose aura is active. Select a compatible signal to sample it for **3.5 aura**. The sampled level is capped by both your current level and the source’s level.
2. Choose a sampled technique and bind it to **X**, **C**, **V**, **B** or **N**. Your first active sample fills the five bindings automatically. You can mix eligible skills from active samples.
3. Use **Aura memory** on the Ability screen to return to a saved sample. You have **four memory slots**. When all four are occupied, the game prompts you to choose which memory to replace.

| Your current level | Active samples at once |
| --- | --- |
| Below 4.0 | 1 |
| 4.0–5.4 | 2 |
| 5.5–6.9 | 3 |
| 7.0 and above | 4 |

Below 3.5, an active sample expires after a short time. Its saved memory is still available. At **5.0**, you can spend **15 aura** to amplify a sample’s strongest stat. Amplification also raises its upkeep. Minefield requires 5.0 to sample. Sampling Telekinesis depends on the server’s settings.

## Channel Master

Channel Master reconstructs an ability from a library. With the default open-library setting, the 28 eligible families are available immediately. A server can instead require you to discover families by sensing active users.

1. Activate your aura and press **H** to open the **Channel Master Library**.
2. Select a family. Set its **Copy level** with the slider or the **− / +** buttons. The upper limit is the lower of your current level and that family’s allowed maximum.
3. Preview its stats or skills, then apply the channel. The selected family’s techniques occupy your skill keys. Higher reconstruction levels cost more aura to equip, sustain and cast.

For example, equipping a **3.0** channel costs **8.8 aura**. Equipping a **6.0** channel costs **14.8 aura**. A reconstruction at **6.0 or above** unlocks all six of that family’s skills, including its signature. Below 6.0, individual unlocks apply. Cast costs, cooldowns and skill conditions still apply at every level.

At **95% mastery**, you can retain another channel if you have a free active slot. Select an already-retained family to equip it. Compatible retained pairs can use **Master Channel Convergence** in the sixth slot. The library lets you switch that slot back to the selected family’s signature.

## Stagger, wounds and skill gates

You can keep charging through bleeding and glancing hits. A strong direct impact can break the charge. After an impact stagger ends, ordinary combat staggers have a 16-tick recovery window. Dedicated Heavy Punch still uses **J**.

Wound location, severity, treatment, Recovery and Defense affect blood loss. Treat penetrating and vascular wounds first. Recovery of 8.0 or higher gradually repairs non-amputation injuries. A missing limb still requires the Limb Restoration Catalyst.

A technique can require both Mastery and actual level. Look at its unlock level on the skill page. Weaker families can complete their kits within their own potential. High-tier signatures generally open at 5.0 or later, and God-tier signatures generally require 6.0 or later.

## Automatic High-tier traits

Barrier gains physical durability with its aura lowered. Time Manipulation improves dodge opportunities, and Energy Discharge supports gradual recovery. A native High-tier Lightning user senses powered redstone automatically, typically around 20 blocks away at level 5.0. **H** makes a deliberate reading. Server configuration can adjust the maximum sensory radius and automatic electrical messages. High-tier Aura Manipulation can sense nearby active auras without a manual scan.
