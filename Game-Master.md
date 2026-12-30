# Game Master

**Hosting a match?** Use `/gm open` as a server operator with permission level 2 or higher. In your own single-player world, open **Game Master** from the Aura menu. **Joining a friend?** Choose **Join** and then **Ready up** on their invitation, or choose **Spectate**. Reopen an invitation with `/gm lobby`.

## Run a first match

Try **Survival** if you're alone or want to play on the same side as a friend. The default objective is five waves in ten minutes.

1. Stand in an open area and choose **Modes → Survival**. Pick the mode first, as switching modes resets the rules.
2. Open **Arena → Area here** for a 65 × 65 area. Check the starting points with **Outline · 40 s**. If you edit a point, click **Apply area** before leaving the tab.
3. In **Teams → Players**, use **Join as player** if you're playing. In **Roster**, click the side next to a friend's name to invite them. Check for **Ready** beside each joined player.
4. To add a specific opponent, open **Teams** and click **+ NPC** on the enemy side. Click its name to change its ability, identity or level. In Survival, NPCs enter the enemy waves.
5. Choose **Start match**. Use the preparation countdown to check your temporary ability and find your team. Between waves, you have six seconds to regroup.

![Two players and four NPC hunters facing a Telekinesis opponent in God-Tier Hunt](images/295/roster.jpg)

## Choose a mode

| Mode | How to play | Add NPCs |
| --- | --- | --- |
| **Hide & Seek** | Hide until time runs out or tag hiders up close. Use tracking or rescue when enabled. | No |
| **God-Tier Hunt** | Hunters work together against one god-tier opponent. | Yes |
| **Battle Royale** | Stay inside the arena and be the last team standing. | No |
| **Capture the Flag** | Take the flag at the opposing spawn and carry it back to your base. | No |
| **VIP Protection** | Guards protect the VIP. Attackers can capture the VIP by staying close. | Yes |
| **Ability Roulette** | Your ability changes at each interval. Check your new moves before going back into combat. | No |
| **Infection** | Survive the timer. Defeated survivors switch sides and hunt their old team. | No |
| **Ability Tournament** | Set the team size for duels or squads. Winners advance through the bracket. | Yes |
| **Survival** | Defend against waves of increasingly powerful enemies. | Yes |
| **Manhunt** | Runners race to extraction while pursuers try to intercept them. | No |
| **Custom Event** | Set a victory condition for elimination, survival, extraction or score. | Yes |

Press **I** by default for an event action, such as picking up a flag. You can also use `/gm action`. Follow the objective prompt for distance and timing.

![Game Master mode selection and preview of the arena](images/295/hunt.jpg)

## Set teams and powers

- **Roster** shows who's playing, each side and who is ready. Click a side to move a participant. Click an assigned name to edit the profile. **Balance** can redistribute the teams.
- **Players** lets you search for a name. **Defaults** sets the baseline for each side. In supported modes, **NPCs** lets you manage individual opponents.
- **Rules** controls the ability pool, assignment, timers, damage and lives. You can give everyone the same power for a mirror match, or let players choose from a shortlist. After changing the pool or assignment, check who needs to ready up again.
- **Presets** saves a setup for another night. Invite people again when you reuse it. **Arena → Saved areas** stores locations separately.

## Mark a custom arena

On **Arena → Map & points**, select a point label and click the map to place it. Scroll to zoom, right-click to recenter or use **My feet** for the block you're standing on. Set two opposite corners, then the team starts, spectator position and objective. Adjust Y inside a multistory building. **Align starts** brings the four points inside the corners.

Choose an area outside raid rooms, boss chambers, the Ability Lab and other matches. Keep starts on safe ground. For Manhunt, put the objective far enough from the runners to give the pursuers a chance.

![Editing the arena corners, team starts and goal on the map](images/295/arena.jpg)

## Set terrain and equipment rules

New events allow wall damage and repairs by default. Check terrain options on older presets. Building doors remain usable during a match. If someone knocks out a support, watch for [falling masonry](Destruction.md#dodge-falling-debris). Final Impact is disabled in nonlethal events, and PvP rules still apply.

Event teams take over during the match. Joining closes the menu and your usual party returns afterward. Game Masters can use `/gm firearms` and `/gm ammunition` during events. Match ammunition stays separate from permanent reserves. Check [firearm dependencies and controls](Getting-started.md) before hosting.

## While the match is running

From **Live**, pause or resume, follow a participant, enter the spectator camera or send an announcement. Use **End event** to close the match. Participants can use `/gm leave`. **Results** shows history and rankings, also available through `/gm stats`.

The event uses temporary profiles. Ordinary residents disappear for participants while other people can still see the town. Fallen bodies and blood can remain through revives and later waves, subject to the event rules and your [effects settings](Audio-and-settings.md). At the end, the event clears its remains and restores your normal character.

## If Start match won't work

Check that at least one human player has joined as a fighter and every joined participant is ready. In God-Tier Hunt, move or remove the current god-tier before adding another. If server PvP is off, try cooperative Survival or disable combat for a multiplayer game. Hardcore worlds require nonlethal rules.

[Wiki home](README.md) · [Parties and raids](Parties-and-raids.md) · [Combat and copying](Combat-and-copying.md)
