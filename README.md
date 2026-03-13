# Valentines Site (Phone-first)

## What it has
- Password screen → shows an error when the password is wrong
- Main menu with multiple choices (3 games + pictures)
- Each game ends on a poem screen
- Poem screen supports your voice recording via an audio player

## Customize it

### Change the password
Open [common.js](file:///c:/Users/NOEL/Desktop/TRIALS/valentines/js/common.js) and edit:

- `const PASSWORD = "ILoveYou";`

### Change the poems
In [common.js](file:///c:/Users/NOEL/Desktop/TRIALS/valentines/js/common.js), edit `poemLibrary` (title/meta/text).

### Add your pictures
Replace the placeholder files inside:
- `assets/photos/`

You can use **.jpg**, **.png**, **.gif**, or **.svg**.
Just make sure to update the filenames in `galleryImages` inside `js/common.js`.

### Add your voice recordings
You can have a different recording for each game poem.
Save your audio files in `assets/audio/` with these exact names:

- `memory.mp3` (for Memory Match)
- `tap.mp3` (for Tap Hearts)
- `gallery.mp3` (for Pictures)
- `quiz.mp3` (Generic recording for Sweet Quiz)
- `quiz-0-1-2.mp3` (Example of a specific quiz combination)

**For the Quiz:**
The filename depends on her choices (0, 1, or 2 for each of the 3 questions).
Example: If she chose the 1st option for all 3 questions, the file needed is `quiz-0-0-0.mp3`.
If you don't record a specific combination, it will fall back to playing `quiz.mp3`.

### Add background music (BGM)
Add your song here:
- `assets/audio/bgm.mp3`

Then use the Music button on the site to play/pause and adjust volume.



## Run it
- Start at `index.html`.
- Best on phones: use any simple local server (or GitHub Pages / Netlify) so audio and images load reliably.
