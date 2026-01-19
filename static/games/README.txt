BrainSparkz Game Integration Guide
==================================

This directory contains game files dynamically loaded by the BrainSparkz platform.

1. File Naming Convention
-------------------------
To link a game to a specific chapter, name the HTML file as follows:
class_{class}_{subject}_{chapter}.html

- Convert all text to lowercase.
- Replace spaces and hyphens with underscores (_).
- Example: "Class 6", "Science", "The Wonderful World of Science"
  -> class_6_science_the_wonderful_world_of_science.html

2. Score Submission (Required)
------------------------------
Your game MUST be an HTML file (can include internal JS/CSS).
To report the final score and close the game, your game code must send a message to the parent window:

```javascript
// Example: Send score 100 when game is over
window.parent.postMessage({ 
    type: 'GAME_COMPLETE', 
    score: 100 
}, '*');
```

3. "File Missing" Behavior
--------------------------
If the system cannot find a file matching the naming convention for a chapter, it will:
- Mark the "Game" task as completed automatically.
- Award 0 XP.
- Unlock the next task (Activities).
