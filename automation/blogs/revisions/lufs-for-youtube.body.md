The LUFS level to aim for on YouTube is about **-14 LUFS integrated, with true peaks at or below -1 dBTP**. Export close to that and your video should sit at a similar volume to most others.

Treat it as a widely used working figure, not an official rule. YouTube's [recommended upload encoding settings](https://support.google.com/youtube/answer/1722171?hl=en) cover codecs, sample rate and bitrates, but give no loudness target.

This guide covers targets by type of video, how to measure and fix your file with FFmpeg, and how to check what YouTube did to it after upload.

## Recommended LUFS targets for YouTube videos

These are our recommendations, not platform requirements.

| Content | Integrated | True peak |
|---|---|---|
| Talking head, tutorial, vlog | About -14 LUFS | -1 dBTP |
| Podcast-style video with two speakers | -16 to -14 LUFS | -1 dBTP |
| Music video or performance | -14 LUFS, or your artistic master | -1 dBTP |
| Short films with wide dynamics | -18 to -14 LUFS | -1 dBTP |

Consistency between your own videos matters more to a subscriber than hitting a number to the decimal.

## What LUFS means

**LUFS** is Loudness Units relative to Full Scale. Unlike a peak meter, it estimates how loud something sounds over time. **True peak** is the highest level of the reconstructed waveform. You will usually see these values:

| Measurement | What it tells you |
|---|---|
| Integrated loudness (I) | Average loudness of the whole programme. This is the main target |
| Loudness range (LRA) | How much the loudness varies between quiet and loud sections |
| True peak (TP, dBTP) | The highest level of the reconstructed waveform, including between samples |
| Short-term and momentary | Loudness over a few seconds or less, useful while mixing |

A single loud clap can push the peak near 0 dB while the video still sounds quiet. That is why normalising to peak level does not give consistent loudness.

## What YouTube actually says

For uploads, YouTube's help page recommends:

- AAC-LC, Opus or Eclipsa Audio
- 48 kHz sample rate
- 384 kbps for stereo, 128 kbps for mono and 512 kbps for 5.1

On playback, YouTube also has [Stable volume](https://support.google.com/youtube/answer/14106294?hl=en), which is on by default and continuously adjusts levels to reduce the variation between quiet and loud. It is not available on all videos, and viewers can switch it off. So what a viewer hears may not match your export exactly.

The -14 LUFS figure is widely repeated by audio engineers and creator tools. For comparison, [Spotify does publish its numbers](https://support.spotify.com/us/artists/article/loudness-normalization/): it adjusts tracks to -14 LUFS and asks for masters below -1 dB true peak. That is a Spotify specification, not a YouTube one, but it makes -14 a sensible target if you publish to both.

## Mix first, normalise last

Normalisation changes level. It does not fix a poor mix. Before you measure:

1. Clean up noise, hum and harsh room sound.
2. Balance dialogue clip by clip so no sentence drops away.
3. Use gentle compression on speech if the level swings a lot.
4. Set music under speech so words stay clear on a phone speaker.
5. Put a limiter last on the master to hold true peaks.

Then measure the whole timeline with the loudness meter in your editing software, playing it from start to finish. A reading taken from a single section is not integrated loudness.

## How to measure a finished file with FFmpeg

[FFmpeg](https://ffmpeg.org/ffmpeg-filters.html#loudnorm) is free and measures any exported file. This command reads the audio and writes nothing:

```bash
ffmpeg -hide_banner -i input.mp4 -af ebur128=peak=true -f null -
```

At the end you get a summary with integrated loudness (I), loudness range (LRA) and true peak (Peak). On long files the per-frame log is large, so scroll to the Summary block.

## Two-pass loudness normalisation

FFmpeg's `loudnorm` filter applies EBU R128 loudness normalisation. Its defaults are -24 LUFS integrated, 7 LU range and -2 dBTP, so always set your own values. Running it twice gives a more predictable result than a single pass.

### Pass 1: analyse

```bash
ffmpeg -hide_banner -i input.mp4 -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null -
```

The JSON at the end includes `input_i`, `input_tp`, `input_lra`, `input_thresh` and `target_offset`.

### Pass 2: apply

Copy those values into the second command. The numbers below come from our test clip; replace them with yours.

```bash
ffmpeg -i input.mp4 -af "loudnorm=I=-14:TP=-1:LRA=11:measured_I=-33.88:measured_TP=-29.38:measured_LRA=0.10:measured_thresh=-43.88:offset=0.04:linear=true:print_format=summary" -c:v copy -c:a aac -b:a 384k -ar 48000 output.mp4
```

- `measured_*` passes in the first-pass results.
- `offset` takes the `target_offset` value.
- `-c:v copy` keeps the video stream untouched, so there is no picture quality loss.
- `-ar 48000` sets the sample rate explicitly.

### How we checked these commands

We ran both passes with FFmpeg 9.0.2 on a generated 20-second clip: a 300 Hz sine tone, reduced by 12 dB, over a test pattern. We then measured the output with `ebur128`.

| Measurement | Input | Output |
|---|---|---|
| Integrated loudness | -33.9 LUFS | -14.0 LUFS |
| True peak | -29.4 dBTP | about -9.6 dBTP |

The filter reported linear mode. A steady tone is far simpler than speech or music, so this shows that the commands run, not how your mix will sound. Measure your own output.

## Linear vs dynamic mode: check the summary

This is the detail most tutorials skip. Linear mode applies one consistent gain, which preserves your mix. According to the FFmpeg documentation, the filter reverts to dynamic mode if the conditions for linear are not met, for example when the required gain would push true peak above your target, or when the target loudness range is lower than the source range.

Dynamic mode changes gain over time and can make quiet passages pump. It also upsamples to 192 kHz internally, which is another reason to set `-ar`.

Read the `Normalization Type` line in the pass 2 summary. If it says Dynamic and you did not want that:

- Raise `LRA` to at least the measured source range.
- Lower the integrated target slightly, for example to -16.
- Or tame the loudest peaks with a limiter in your editor and export again.

## Check your loudness after upload

YouTube shows its own loudness reading for a video:

1. Open your video on YouTube in a desktop browser and set the player volume to 100%.
2. Right-click the video and choose **Stats for nerds**.
3. Find the line that starts with **Volume / Normalized** and read the **content loudness** value.

| Content loudness | What it means |
|---|---|
| Positive, such as 6 dB | Louder than YouTube's reference level, so playback is turned down by that amount |
| Close to 0 dB | At about the reference level |
| Negative, such as -3 dB | Quieter than the reference level, and not turned up |
| No value shown | The video may not have been measured yet |
Caption: Based on mastering engineer Ian Shepherd's [explanation of Stats for nerds](https://productionadvice.co.uk/stats-for-nerds/), written in 2017. YouTube does not document this reading for creators, and the display may have changed.

If your video shows a clearly negative value, it will probably sound quiet next to others. Raise the level in your project and export again. A small positive value is nothing to worry about.

## Troubleshooting

**The video sounds quiet next to others.** Measure integrated loudness. A file at -23 LUFS will sound noticeably quieter than one mixed near -14.

**Peaks exceed -1 dBTP after upload encoding.** Lossy encoding can raise peaks. Leave more headroom, for example -1.5 or -2 dBTP.

**Music is fine but speech gets buried.** This is a balance problem. Lower the music under dialogue; normalising the whole file will not separate them.

**Each video in a series sounds different.** Save one export preset and measure every file against the same target before upload.

## Pre-upload checklist

- Mix is balanced and listened to on headphones and a phone
- Integrated loudness is near your target
- True peak is at or below -1 dBTP
- Sample rate is 48 kHz
- Audio codec is AAC-LC or Opus
- Captions are prepared and checked

If you would rather hand this off, our [video editing services](/services/video-editing) cover sound balance alongside the cut. For the picture side of viewer retention, read [the 3-second hook formula for Reels](/blogs/the-3-second-hook-formula-for-reels) and [cutting for retention without chaos](/blogs/cutting-for-retention-without-chaos).
